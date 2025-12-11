// backend/routes/expenses.js
// backend/routes/expenses.js
// const express = require("express");
// const mongoose = require("mongoose");
// const auth = require("../middleware/auth");
// const Expense = require("../models/Expense");

// const router = express.Router();

// /**
//  * GET /api/expenses
//  * Get all expenses for authenticated user (supports query filters)
//  */
// router.get("/", auth, async (req, res) => {
//   const { search, category, sortBy, from, to } = req.query;
//   const query = { userId: req.user.id };

//   if (search) query.title = { $regex: search, $options: "i" };
//   if (category) query.category = category;
//   if (from || to) {
//     query.date = {};
//     if (from) query.date.$gte = new Date(from);
//     if (to) query.date.$lte = new Date(to);
//   }

//   try {
//     let expenses = await Expense.find(query).sort({ date: -1 });
//     if (sortBy === "amount") expenses = expenses.sort((a, b) => b.amount - a.amount);
//     res.json(expenses);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// /**
//  * GET /api/expenses/summary/totals
//  * Get totals grouped by category
//  */
// router.get("/summary/totals", auth, async (req, res) => {
//   try {
//     const agg = await Expense.aggregate([
//       { $match: { userId: new mongoose.Types.ObjectId(req.user.id) } },
//       { $group: { _id: "$category", total: { $sum: "$amount" } } },
//     ]);
//     res.json(agg);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// /**
//  * POST /api/expenses
//  * Create new expense
//  */
// router.post("/", auth, async (req, res) => {
//   const { title, amount, category, date, notes } = req.body;
//   try {
//     const exp = new Expense({ userId: req.user.id, title, amount, category, date, notes });
//     await exp.save();
//     res.json(exp);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// /**
//  * GET /api/expenses/:id
//  * Get single expense by id
//  */
// router.get("/:id", auth, async (req, res) => {
//   try {
//     const expense = await Expense.findById(req.params.id);
//     if (!expense) return res.status(404).json({ msg: "Expense not found" });
//     if (expense.userId.toString() !== req.user.id)
//       return res.status(401).json({ msg: "Not authorized" });
//     res.json(expense);
//   } catch (err) {
//     console.error(err);
//     if (err.kind === "ObjectId") return res.status(404).json({ msg: "Expense not found" });
//     res.status(500).send("Server error");
//   }
// });

// /**
//  * PUT /api/expenses/:id
//  * Update expense
//  */
// router.put("/:id", auth, async (req, res) => {
//   try {
//     const updates = req.body;
//     const updated = await Expense.findOneAndUpdate(
//       { _id: req.params.id, userId: req.user.id },
//       updates,
//       { new: true }
//     );
//     if (!updated) return res.status(404).json({ msg: "Expense not found or not authorized" });
//     res.json(updated);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// /**
//  * DELETE /api/expenses/:id
//  * Delete expense
//  */
// router.delete("/:id", auth, async (req, res) => {
//   try {
//     const removed = await Expense.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
//     if (!removed) return res.status(404).json({ msg: "Expense not found or not authorized" });
//     res.json({ msg: "Expense deleted" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Server error");
//   }
// });

// module.exports = router;


// backend/routes/expenses.js
const express = require("express");
const mongoose = require("mongoose");
const auth = require("../middleware/auth");
const Expense = require("../models/Expense");

const router = express.Router();

/**
 * GET /api/expenses
 * Get all expenses for authenticated user (supports query filters)
 * Query params: search, category, from, to, sortBy
 * sortBy values supported: amount (desc), amount_asc, date_asc, date_desc (default)
 */
router.get("/", auth, async (req, res) => {
  const { search, category, sortBy, from, to } = req.query;
  const query = { userId: req.user.id };

  if (search) query.title = { $regex: search, $options: "i" };
  if (category) query.category = category;
  if (from || to) {
    query.date = {};
    if (from) query.date.$gte = new Date(from);
    if (to) query.date.$lte = new Date(to);
  }

  try {
    // Build sort object for MongoDB
    // Default: sort by date descending (most recent first)
    let sortObj = { date: -1 };

    if (sortBy === "amount") {
      // amount descending
      sortObj = { amount: -1, date: -1 };
    } else if (sortBy === "amount_asc") {
      // amount ascending
      sortObj = { amount: 1, date: -1 };
    } else if (sortBy === "date_asc") {
      sortObj = { date: 1 };
    } else if (sortBy === "date_desc") {
      sortObj = { date: -1 };
    }

    const expenses = await Expense.find(query).sort(sortObj);
    return res.json(expenses);
  } catch (err) {
    console.error("GET /expenses error:", err);
    res.status(500).send("Server error");
  }
});

/**
 * GET /api/expenses/summary/totals
 * Get totals grouped by category
 */
router.get("/summary/totals", auth, async (req, res) => {
  try {
    const agg = await Expense.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(req.user.id) } },
      { $group: { _id: "$category", total: { $sum: "$amount" } } },
    ]);
    res.json(agg);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

/**
 * POST /api/expenses
 * Create new expense
 */
router.post("/", auth, async (req, res) => {
  const { title, amount, category, date, notes } = req.body;
  try {
    const exp = new Expense({ userId: req.user.id, title, amount, category, date, notes });
    await exp.save();
    res.json(exp);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

/**
 * GET /api/expenses/:id
 * Get single expense by id
 */
router.get("/:id", auth, async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) return res.status(404).json({ msg: "Expense not found" });
    if (expense.userId.toString() !== req.user.id)
      return res.status(401).json({ msg: "Not authorized" });
    res.json(expense);
  } catch (err) {
    console.error(err);
    if (err.kind === "ObjectId") return res.status(404).json({ msg: "Expense not found" });
    res.status(500).send("Server error");
  }
});

/**
 * PUT /api/expenses/:id
 * Update expense
 */
router.put("/:id", auth, async (req, res) => {
  try {
    const updates = req.body;
    const updated = await Expense.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      updates,
      { new: true }
    );
    if (!updated) return res.status(404).json({ msg: "Expense not found or not authorized" });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

/**
 * DELETE /api/expenses/:id
 * Delete expense
 */
router.delete("/:id", auth, async (req, res) => {
  try {
    const removed = await Expense.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!removed) return res.status(404).json({ msg: "Expense not found or not authorized" });
    res.json({ msg: "Expense deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

module.exports = router;
