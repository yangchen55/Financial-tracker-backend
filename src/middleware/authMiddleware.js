import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
export const auth = async (req, res, next) => {
  try {
    // 1. get access token from header
    let accessToken = req.headers.authorization;
    console.log("Auth Middleware Header:", req.headers);
    console.log("AccessToken:", accessToken);

    // 2. verify token
    let data = jwt.verify(accessToken, "TOPSECRET");

    if (data?.email) {
      let userData = await User.findOne({ email: data.email });

      if (userData) {
        // user has been authenticated
        userData.password = "";
        // attach userData to request
        req.userData = userData;
        next();
      } else {
        return res.send({
          status: "error",
          message: "Invalid User",
        });
      }
    } else {
      return res.status(403).send({
        status: "error",
        message: "Invalid Token",
      });
    }
  } catch (err) {
    console.log(err.message);
    return res.status(403).send({
      status: "error",
      message: "Auth Error",
    });
  }
};
