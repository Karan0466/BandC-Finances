import { Router, type IRouter } from "express";
import { db, transactionsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { CreateTransactionBody, UpdateTransactionBody } from "@workspace/api-zod";

const router: IRouter = Router();

function serializeRow(r: typeof transactionsTable.$inferSelect) {
  return {
    id: r.id,
    type: r.type,
    amount: Number(r.amount),
    clientName: r.clientName ?? null,
    description: r.description,
    category: r.category,
    date: r.date instanceof Date ? r.date.toISOString() : String(r.date),
    createdAt: r.createdAt instanceof Date ? r.createdAt.toISOString() : String(r.createdAt),
  };
}

router.get("/transactions", async (_req, res) => {
  try {
    const rows = await db
      .select()
      .from(transactionsTable)
      .orderBy(transactionsTable.date);
    res.json(rows.map(serializeRow));
  } catch (_err) {
    res.status(500).json({ error: "Failed to fetch transactions" });
  }
});

router.post("/transactions", async (req, res): Promise<void> => {
  try {
    const parsed = CreateTransactionBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid transaction data" });
      return;
    }
    const { id, type, amount, clientName, description, category, date } = parsed.data;
    const rows = await db
      .insert(transactionsTable)
      .values({
        id,
        type,
        amount: String(amount),
        clientName: clientName ?? null,
        description,
        category,
        date: date instanceof Date ? date : new Date(date),
      })
      .returning();
    res.status(201).json(serializeRow(rows[0]));
  } catch (err: unknown) {
    if (err !== null && typeof err === "object" && "code" in err && err.code === "23505") {
      res.status(409).json({ error: "Transaction already exists" });
      return;
    }
    res.status(500).json({ error: "Failed to create transaction" });
  }
});

router.put("/transactions/:id", async (req, res): Promise<void> => {
  try {
    const { id } = req.params;
    const parsed = UpdateTransactionBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid transaction data" });
      return;
    }
    const { type, amount, clientName, description, category } = parsed.data;
    const rows = await db
      .update(transactionsTable)
      .set({ type, amount: String(amount), clientName: clientName ?? null, description, category })
      .where(eq(transactionsTable.id, id))
      .returning();
    if (rows.length === 0) {
      res.status(404).json({ error: "Transaction not found" });
      return;
    }
    res.json(serializeRow(rows[0]));
  } catch (_err) {
    res.status(500).json({ error: "Failed to update transaction" });
  }
});

router.delete("/transactions/:id", async (req, res): Promise<void> => {
  try {
    const { id } = req.params;
    const deleted = await db
      .delete(transactionsTable)
      .where(eq(transactionsTable.id, id))
      .returning();
    if (deleted.length === 0) {
      res.status(404).json({ error: "Transaction not found" });
      return;
    }
    res.json({ success: true });
  } catch (_err) {
    res.status(500).json({ error: "Failed to delete transaction" });
  }
});

router.delete("/transactions", async (_req, res) => {
  try {
    await db.delete(transactionsTable);
    res.json({ success: true });
  } catch (_err) {
    res.status(500).json({ error: "Failed to clear transactions" });
  }
});

export default router;
