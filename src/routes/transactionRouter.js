import express from "express";
import {
  createTransaction,
  deleteTransaction,
  deleteManyTransactions,
  getTransactionDetails,
  updateTransaction,
} from "../controllers/transactionControllers.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

// get User detail api
// CRUD transaction

// create transaction
router.post("/", auth, createTransaction);

// GET /api/v1/transactions
router.get("/", auth, getTransactionDetails);

// DELETE /api/v1/transactions/:_id
router.delete("/:_id", auth, deleteTransaction);

// DELETE /api/v1/transactions/ (bulk delete)
router.delete("/", auth, deleteManyTransactions);

// PATCH /api/v1/transactions/:_id
router.patch("/:_id", auth, updateTransaction);

// // DELETE /api/v1/transactions/*
// router.delete("/:paramerterVariable", (req, res) => {
//   let pv = req.params.paramerterVariable;
//   console.log("parameter", pv);

//   let query = req.query.randomvariable;
//   let search2 = req.query.search2;
//   console.log("query", query);
//   console.log("search2", search2);

//   return res.send({ status: "success" });
// });

export default router;
