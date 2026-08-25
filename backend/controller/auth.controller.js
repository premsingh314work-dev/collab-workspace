import bcrypt from "bcryptjs";
import { SetCookies } from "../libs/cookies.js";
import { GenerateJWTtoken } from "../libs/jwt.js";
import User from "../models/user.model.js";

export const SignupMethod = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existing_user = await User.findOne({ email: email });
    if (existing_user) {
      console.log(existing_user);
      return res.status(409).json({ message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const new_user = new User({ name, email, password: hashedPassword });

    await new_user.save();

    const payload = {
      _id: new_user._id,
    };

    const token = GenerateJWTtoken(payload);
    SetCookies(token, res);

    res.status(201).json({
      message: "User created and Logged in!",
      user: new_user,
      token: token,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Server error" });
  }
};

export const LoginMethod = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = GenerateJWTtoken({ _id: user._id });
    SetCookies(token, res);
    res.status(200).json({ message: "Logged in", user });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
