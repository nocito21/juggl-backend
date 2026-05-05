import { Router, type IRouter } from "express";
import { eq, and } from "drizzle-orm";
import { db, tasksTable, partnershipsTable } from "@workspace/db";
import { requireAuth, type AuthenticatedRequest } from "../lib/auth";

const router: IRouter = Router();

router.get("/tasks", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as AuthenticatedRequest).user;

  const tasks = await db
    .select()
    .from(tasksTable)
    .where(eq(tasksTable.userId, userId))
    .orderBy(tasksTable.dueDate);

  res.json(tasks.map(toApiTask));
});

router.post("/tasks", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as AuthenticatedRequest).user;
  const body = req.body as Record<string, unknown>;

  if (!body.text || !body.role || !body.dueDate) {
    res.status(400).json({ error: "text, role, and dueDate are required" });
    return;
  }

  const [task] = await db
    .insert(tasksTable)
    .values({
      id: typeof body.id === "string" ? body.id : undefined,
      userId,
      text: body.text as string,
      role: body.role as string,
      dueDate: new Date(body.dueDate as string),
      time: (body.time as string | null) ?? null,
      isDone: (body.isDone as boolean) ?? false,
      assigneeName: (body.assigneeName as string | null) ?? null,
      reminderLevel: (body.reminderLevel as string) ?? "nudge",
      recurrence: (body.recurrence as string | null) ?? null,
      notifyOthers: (body.notifyOthers as boolean) ?? true,
      location: (body.location as string | null) ?? null,
      notes: (body.notes as string | null) ?? null,
      createdAt: body.createdAt ? new Date(body.createdAt as string) : new Date(),
      completedAt: body.completedAt ? new Date(body.completedAt as string) : null,
    })
    .returning();

  req.log.info({ taskId: task.id, userId }, "Task created");
  res.status(201).json(toApiTask(task));
});

router.post("/tasks/sync", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as AuthenticatedRequest).user;
  const { tasks: incomingTasks } = req.body as { tasks: Record<string, unknown>[] };

  if (!Array.isArray(incomingTasks)) {
    res.status(400).json({ error: "tasks must be an array" });
    return;
  }

  for (const t of incomingTasks) {
    if (!t.text || !t.role || !t.dueDate) continue;

    await db
      .insert(tasksTable)
      .values({
        id: typeof t.id === "string" ? t.id : undefined,
        userId,
        text: t.text as string,
        role: t.role as string,
        dueDate: new Date(t.dueDate as string),
        time: (t.time as string | null) ?? null,
        isDone: (t.isDone as boolean) ?? false,
        assigneeName: (t.assigneeName as string | null) ?? null,
        reminderLevel: (t.reminderLevel as string) ?? "nudge",
        recurrence: (t.recurrence as string | null) ?? null,
        notifyOthers: (t.notifyOthers as boolean) ?? true,
        location: (t.location as string | null) ?? null,
        notes: (t.notes as string | null) ?? null,
        createdAt: t.createdAt ? new Date(t.createdAt as string) : new Date(),
        completedAt: t.completedAt ? new Date(t.completedAt as string) : null,
      })
      .onConflictDoUpdate({
        target: tasksTable.id,
        set: {
          text: t.text as string,
          role: t.role as string,
          dueDate: new Date(t.dueDate as string),
          time: (t.time as string | null) ?? null,
          isDone: (t.isDone as boolean) ?? false,
          assigneeName: (t.assigneeName as string | null) ?? null,
          reminderLevel: (t.reminderLevel as string) ?? "nudge",
          recurrence: (t.recurrence as string | null) ?? null,
          notifyOthers: (t.notifyOthers as boolean) ?? true,
          location: (t.location as string | null) ?? null,
          notes: (t.notes as string | null) ?? null,
          completedAt: t.completedAt ? new Date(t.completedAt as string) : null,
          updatedAt: new Date(),
        },
      });
  }

  const userTasks = await db
    .select()
    .from(tasksTable)
    .where(eq(tasksTable.userId, userId))
    .orderBy(tasksTable.dueDate);

  const acceptedPartnership = await db
    .select()
    .from(partnershipsTable)
    .where(
      and(
        eq(partnershipsTable.status, "accepted"),
      ),
    )
    .then((rows) =>
      rows.find(
        (r) => r.userId === userId || r.partnerId === userId,
      ),
    );

  let partnerTasks: typeof userTasks = [];
  if (acceptedPartnership) {
    const partnerId =
      acceptedPartnership.userId === userId
        ? acceptedPartnership.partnerId
        : acceptedPartnership.userId;

    partnerTasks = await db
      .select()
      .from(tasksTable)
      .where(eq(tasksTable.userId, partnerId))
      .orderBy(tasksTable.dueDate);
  }

  req.log.info(
    { userId, synced: incomingTasks.length, partner: partnerTasks.length },
    "Tasks synced",
  );

  res.json({
    tasks: userTasks.map(toApiTask),
    partnerTasks: partnerTasks.map(toApiTask),
  });
});

router.patch("/tasks/:id", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as AuthenticatedRequest).user;
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const body = req.body as Record<string, unknown>;

  const [existing] = await db
    .select()
    .from(tasksTable)
    .where(and(eq(tasksTable.id, raw), eq(tasksTable.userId, userId)));

  if (!existing) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  const updates: Partial<typeof tasksTable.$inferInsert> = {};
  if (body.text !== undefined) updates.text = body.text as string;
  if (body.role !== undefined) updates.role = body.role as string;
  if (body.dueDate !== undefined) updates.dueDate = new Date(body.dueDate as string);
  if ("time" in body) updates.time = (body.time as string | null) ?? null;
  if (body.isDone !== undefined) updates.isDone = body.isDone as boolean;
  if ("assigneeName" in body) updates.assigneeName = (body.assigneeName as string | null) ?? null;
  if (body.reminderLevel !== undefined) updates.reminderLevel = body.reminderLevel as string;
  if ("recurrence" in body) updates.recurrence = (body.recurrence as string | null) ?? null;
  if (body.notifyOthers !== undefined) updates.notifyOthers = body.notifyOthers as boolean;
  if ("location" in body) updates.location = (body.location as string | null) ?? null;
  if ("notes" in body) updates.notes = (body.notes as string | null) ?? null;
  if ("completedAt" in body) updates.completedAt = body.completedAt ? new Date(body.completedAt as string) : null;

  const [updated] = await db
    .update(tasksTable)
    .set(updates)
    .where(and(eq(tasksTable.id, raw), eq(tasksTable.userId, userId)))
    .returning();

  res.json(toApiTask(updated));
});

router.delete("/tasks/:id", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as AuthenticatedRequest).user;
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  const [deleted] = await db
    .delete(tasksTable)
    .where(and(eq(tasksTable.id, raw), eq(tasksTable.userId, userId)))
    .returning();

  if (!deleted) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  res.sendStatus(204);
});

function toApiTask(task: typeof tasksTable.$inferSelect) {
  return {
    id: task.id,
    userId: task.userId,
    text: task.text,
    role: task.role,
    dueDate: task.dueDate.toISOString(),
    time: task.time,
    isDone: task.isDone,
    assigneeName: task.assigneeName,
    reminderLevel: task.reminderLevel,
    recurrence: task.recurrence,
    notifyOthers: task.notifyOthers,
    location: task.location,
    notes: task.notes,
    createdAt: task.createdAt.toISOString(),
    completedAt: task.completedAt?.toISOString() ?? null,
    updatedAt: task.updatedAt.toISOString(),
  };
}

export default router;
