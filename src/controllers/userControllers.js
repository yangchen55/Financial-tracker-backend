export const getUserDetail = async (req, res) => {
  try {
    return res.send({
      status: "success",
      message: "User Details",
      user: req.userData,
    });
  } catch (err) {
    console.log(err.message);
    return res.status(500).send({
      status: "error",
      message: "Server Error",
    });
  }
};
