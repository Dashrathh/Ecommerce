import User from "../model/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    console.log(req.body);

    if (!username || !email || !password) {
      return res.status(401).json({ message: "all field are requried" });
    }

    //  if already exitst

    const already = await User.findOne({ email });

    if (already) {
      return res.status(409).json({ message: "user already register" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      email,
      password: hashPassword,
    });

    return res.status(201).json({ message: "user created successfully", user });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

//  user login

const LoginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(401).json({ message: "all field are required" });
    }

    const user = await User.findOne({ email });
    const validatePass = await bcrypt.compare(password, user.password);

    if (!validatePass) {
      return res.status(401).json({ message: "invalid password" });
    }

    //   generate access Token

    const token = jwt.sign(
      { id: user.id, role: user.role },

      process.env.JWT_SECRETKEY,
      { expiresIn: "1h" },
    );

    // generate refresuToken

    const refreshToken = jwt.sign(
      { id: user.id },  
      process.env.REFRESH_TOKEN_SECRET,
      { expiresIn: "7d" },
    );
    console.log(token);

    //  refresh token in cookie

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
    });

    return res.status(200).json({
      message: "user login succesfully",
      token,
      user: { id: user.id, role: user.role, email: user.email },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

//  logut user

const LogoutUser = async (req, res) => {
  try {
    res.clearCookie("refreshToken")
    return res.status(201).json({ message: "user logout successfully" });
  } catch (error) {}
};

export { registerUser, LoginUser, LogoutUser };
