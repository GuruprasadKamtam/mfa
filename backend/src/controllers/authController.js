import bcrypt from "bcryptjs";
import User from "../models/user.js";
import speakeasy from "speakeasy";
import qrCode from "qrcode";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      username,
      password: hashedPassword,
      isMfaActive: false,
    });

    await newUser.save();
    res.status(201).json({
      message: "User registered Successfully!!!",
    });
  } catch (err) {
    res.status(500).json({
      error: "error registring user",
      message: err,
    });
  }
};

export const login = async (req, res) => {
  console.log("autenticared user is", req.user);
  res.status(200).json({
    message: " user logged in",
    username: req.user.username,
    isMfaActive: req.user.isMfaActive,
  });
};

export const authStatus = async (req, res) => {
  if (req.user) {
    res.status(200).json({
      message: " user logged in",
      username: req.user.username,
      isMfaActive: req.user.isMfaActive,
    });
  } else {
    res.status(401).json({
      message: "unauthorized user",
    });
  }
};

export const logout = async (req, res) => {
  if (!req.user) res.status(401).json({ message: "unauthorized user" });

  // req.logout((err) => {
  //   if (err) return res.status(400).json({ message: "user not logged in" });
  //   res.status(200).json({
  //     message: "logout successfully",
  //   });
  // });

  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.session.destroy((err) => {
      if (err) {
        return next(err);
      }
      res.clearCookie("connect.sid");
      res.status(200).json({message:"Logged Out Successfully"});
    });
  });
};

export const setup2FA = async (req, res) => {
  try {
    console.log("the req.user is", req.user);
    const user = req.user;
    var secret = speakeasy.generateSecret();
    console.log("the secret object is ", secret);
    user.twoFactorSecret = secret.base32;
    user.isMfaActive = true;
    await user.save();
    const url = speakeasy.otpauthURL({
      secret: secret.base32,
      label: `${req.user.username}`,
      issuer: "gurukamtam.com",
      encoding: "base32",
    });
    const qrImageUrl = await qrCode.toDataURL(url);
    res.status(200).json({
      secret: secret.base32,
      qrCode: qrImageUrl,
    });
  } catch (error) {
    res.status(500).json({
      error: "error setting up  2FA",
      message: err,
    });
  }
};

export const verify2FA = async (req, res) => {
  const { token } = req.body;
  const user = req.user;

  const verified = speakeasy.totp.verify({
    secret: user.twoFactorSecret,
    encoding: "base32",
    token,
  });

  if (verified) {
    const jwtToken = jwt.sign(
      {
        username: user.username,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1hr",
      }
    );
    res.status(200).json({
      message: "2FA successful",
      token: jwtToken,
    });
  } else {
    res.status(400).json({
      message: "invalid 2FA token",
    });
  }
};

export const reset2FA = async (req, res) => {
  try {
    const user = req.user;
    user.twoFactorSecret = "";
    user.isMfaActive = false;
    await user.save();
    res.status(200).json({
      message: "2FA reset successful",
    });
  } catch (error) {
    res.status(500).json({
      error: "error resetting 2FA",
      message: error,
    });
  }
};
