import { Router } from "express";
import { db, transactionsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/transactions", async (_req, res) => {
  try {
    const rows = await db
      .select()
      .from(transactionsTable)
      .orderBy(transactionsTable.createdAt);
    res.json(rows.reverse());
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch transactions" });
  }
});

router.post("/transactions", async (req, res) => {
  try {
    const { id, description, category, amount, type, date } = req.body;
    if (!id || !description || !category || amount == null || !type || !date) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const [row] = await db
      .insert(transactionsTable)
      .values({ id, description, category, amount, type, date })
      .returning();
    res.status(201).json(row);
  } catch (err) {
    res.status(500).json({ error: "Failed to create transaction" });
  }
});

router.put("/transactions/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { description, category, amount, type, date } = req.body;
    const [row] = await db
      .update(transactionsTable)
      .set({ description, category, amount, type, date })
      .where(eq(transactionsTable.id, id))
      .returning();
    if (!row) return res.status(404).json({ error: "Not found" });
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: "Failed to update transaction" });
  }
});

router.delete("/transactions/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await db.delete(transactionsTable).where(eq(transactionsTable.id, id));
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete transaction" });
  }
});

router.delete("/transactions", async (_req, res) => {
  try {
    await db.delete(transactionsTable);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to clear transactions" });
  }
});

export default router;
