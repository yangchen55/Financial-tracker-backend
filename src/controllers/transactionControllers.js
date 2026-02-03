import Transaction from "../models/transactionModel.js";

export const getTransactionDetails = async (req, res) => {
  // get transaction details

  let filter = {
    userId: req.userData._id,
  };

  let transactions = await Transaction.find(filter);

  return res.send({
    status: "success",
    message: "Transaction Details",
    transactions,
  });
};

export const createTransaction = async (req, res) => {
  try {
    // create transaction data
    // transaction model
    // {type, amount, tDate, description}
    const newTransactionData = req.body;
    console.log(req.body)

    // insert userid
    // get userData from auth middleware
    newTransactionData.userId = req.userData._id;

    // create transaction data in database
    const data = await Transaction.insertOne(newTransactionData);

    return res.send({
      status: "success",
      message: "Transactions Created",
      transaction: data,
    });
  } catch (err) {
    console.log(err.message);
    return res.send({
      status: "error",
      message: "Server Error",
    });
  }
};

export const deleteTransaction = async (req, res) => {
  try {
    let transactionId = req.params._id;

    let deleteTransaction = await Transaction.deleteOne({ _id: transactionId });

    return res.send({
      status: "success",
      message: "Transaction Deleted",
    });
  } catch (err) {
    console.log(err);
    return res.send({
      status: "error",
      message: "Error deleting",
    });
  }
};


export const updateTransaction = async (req, res) => {
  try {
    // trasnaction id
    let transactionId = req.params._id;

    // update payload
    // {type, amount, tDate, description}

    let updateData = req.body;

    let filter = {
      _id: transactionId,
    };

    let transaction = await Transaction.findOneAndUpdate(filter, updateData, {
      new: true,
    });

    return res.send({
      status: "success",
      message: "Transaction updated",
      transaction,
    });
  } catch (err) {
    console.log(err);
    return res.send({
      status: "error",
      message: "Error deleting",
    });
  }
};

export const deleteManyTransactions = async (req, res) => {
  try {
    const { transactionIds } = req.body;

    if (!transactionIds || !Array.isArray(transactionIds) || transactionIds.length === 0) {
      return res.send({
        status: "error",
        message: "Invalid or empty transactionIds array supplied",
      });
    }

    const filter = {
      _id: { $in: transactionIds },
      userId: req.userData._id,
    };

    const result = await Transaction.deleteMany(filter);

    return res.send({
      status: "success",
      message: `${result.deletedCount} transactions deleted`,
    });
  } catch (error) {
    console.log(error);
    return res.send({
      status: "error",
      message: "Error deleting transactions",
    });
  }
};
