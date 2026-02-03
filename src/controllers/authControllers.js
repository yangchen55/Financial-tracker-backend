import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const signup = async (req, res) => {
  try {
    // logic to create user

    // 1. get request body
    // {email, username, password}

    let newUser = req.body;
    // newUser.password

    // ecrypting password
    newUser.password = bcrypt.hashSync(newUser.password, 10);

    let data = await User.insertOne(newUser);

    data.password = "";

    return res.send({
      status: "success",
      message: "User has been registered!",
      user: data,
    });
  } catch (err) {
    console.log(err.message);
    return res.send({
      status: "error",
      message: err.message.includes("E11000")
        ? "Duplicate User Email!"
        : "Server Error",
    });
  }
};

export const login = async (req, res) => {
  try {
    // login process
    // 1. get email and password

    let { email, password } = req.body;

    //2. get user from database using email
    let userData = await User.findOne({ email: email });

    // 3. check if user exists
    if (userData) {
      // 4. compare password with db password
      let matched = bcrypt.compareSync(password, userData.password);

      if (matched) {
        // 5. create jwt token
        let dataToEncrypt = {
          email: userData.email,
        };

        let accessToken = jwt.sign(dataToEncrypt, "TOPSECRET", {
          expiresIn: "1d",
        });

        return res.status(200).send({
          status: "success",
          message: "User has been logged in!",
          accessToken,
        });
      } else {
        return res.status(401).send({
          status: "error",
          message: "Credentials not matched!",
        });
      }
    } else {
      return res.status(404).send({
        status: "error",
        message: "User not found",
      });
    }
  } catch (err) {
    console.log(err.message);
    return res.status(500).send({
      status: "error",
      message: "Server Error!",
    });
  }
};
