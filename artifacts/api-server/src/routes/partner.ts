import { Router, type IRouter } from "express";
import { eq, and, or } from "drizzle-orm";
import { db, usersTable, tasksTable, partnershipsTable } from "@workspace/db";
import { requireAuth, type AuthenticatedRequest } from "../lib/auth";

const router: IRouter = Router();

router.get("/partner/status", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as AuthenticatedRequest).user;

  const partnerships = await db
    .select()
    .from(partnershipsTable)
    .where(
      or(
        eq(partnershipsTable.userId, userId),
        eq(partnershipsTable.partnerId, userId),
      ),
    );

  if (partnerships.length === 0) {
    res.json({ status: "none", partnershipId: null, partnerId: null, partnerName: null, partnerEmail: null });
    return;
  }

  const p = partnerships[0];
  const partnerId = p.userId === userId ? p.partnerId : p.userId;

  const [partner] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.id, partnerId));

  res.json({
    status: p.status,
    partnershipId: p.id,
    partnerId,
    partnerName: partner?.name ?? null,
    partnerEmail: partner?.email ?? null,
  });
});

router.post("/partner/link", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as AuthenticatedRequest).user;
  const { email } = req.body as { email?: string };

  if (!email) {
    res.status(400).json({ error: "email is required" });
    return;
  }

  const [partnerUser] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email.toLowerCase().trim()));

  if (!partnerUser) {
    res.status(404).json({ error: "No Juggl account found with that email" });
    return;
  }

  if (partnerUser.id === userId) {
    res.status(400).json({ error: "You cannot link yourself as a partner" });
    return;
  }

  const existingPartnerships = await db
    .select()
    .from(partnershipsTable)
    .where(
      or(
        and(eq(partnershipsTable.userId, userId), eq(partnershipsTable.partnerId, partnerUser.id)),
        and(eq(partnershipsTable.userId, partnerUser.id), eq(partnershipsTable.partnerId, userId)),
      ),
    );

  if (existingPartnerships.length > 0) {
    const p = existingPartnerships[0];
    res.json({
      status: p.status,
      partnershipId: p.id,
      partnerId: partnerUser.id,
      partnerName: partnerUser.name,
      partnerEmail: partnerUser.email,
    });
    return;
  }

  const [partnership] = await db
    .insert(partnershipsTable)
    .values({
      userId,
      partnerId: partnerUser.id,
      status: "pending",
    })
    .returning();

  req.log.info({ userId, partnerId: partnerUser.id }, "Partner invitation sent");

  res.json({
    status: partnership.status,
    partnershipId: partnership.id,
    partnerId: partnerUser.id,
    partnerName: partnerUser.name,
    partnerEmail: partnerUser.email,
  });
});

router.post("/partner/accept", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as AuthenticatedRequest).user;
  const { partnershipId } = req.body as { partnershipId?: string };

  if (!partnershipId) {
    res.status(400).json({ error: "partnershipId is required" });
    return;
  }

  const [partnership] = await db
    .select()
    .from(partnershipsTable)
    .where(
      and(
        eq(partnershipsTable.id, partnershipId),
        eq(partnershipsTable.partnerId, userId),
        eq(partnershipsTable.status, "pending"),
      ),
    );

  if (!partnership) {
    res.status(400).json({ error: "No pending invitation found" });
    return;
  }

  const [updated] = await db
    .update(partnershipsTable)
    .set({ status: "accepted" })
    .where(eq(partnershipsTable.id, partnershipId))
    .returning();

  const [partner] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.id, partnership.userId));

  req.log.info({ userId, partnerId: partnership.userId }, "Partnership accepted");

  res.json({
    status: updated.status,
    partnershipId: updated.id,
    partnerId: partnership.userId,
    partnerName: partner?.name ?? null,
    partnerEmail: partner?.email ?? null,
  });
});

router.get("/partner/tasks", requireAuth, async (req, res): Promise<void> => {
  const { userId } = (req as AuthenticatedRequest).user;

  const partnerships = await db
    .select()
    .from(partnershipsTable)
    .where(
      and(
        or(
          eq(partnershipsTable.userId, userId),
          eq(partnershipsTable.partnerId, userId),
        ),
        eq(partnershipsTable.status, "accepted"),
      ),
    );

  if (partnerships.length === 0) {
    res.json([]);
    return;
  }

  const p = partnerships[0];
  const partnerId = p.userId === userId ? p.partnerId : p.userId;

  const tasks = await db
    .select()
    .from(tasksTable)
    .where(eq(tasksTable.userId, partnerId))
    .orderBy(tasksTable.dueDate);

  res.json(
    tasks.map((task) => ({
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
    })),
  );
});

export default router;
