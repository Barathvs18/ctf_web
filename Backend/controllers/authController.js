import User from "../Models/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateTokens.js";
// signup function
export const signup = async (req, res) => {
  try {
    const { username, address, email, mobileNo, password, role } = req.body;

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "invalid email format" });
    }

    const existingUser = await User.findOne({
      $or: [{ email }, { username }, { mobileNo }],
    });

    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        error: "Password must contain letters & numbers (min 6 chars)",
      });
    }

    const hashed_password = await bcrypt.hash(password, 10);

    const new_user = new User({
      username,
      email,
      address,
      mobileNo,
      password: hashed_password,

      // ⚠️ CTF NOTE:
      // Intentionally allowing role from request (vulnerability)
      role: role || "user",
    });

    await new_user.save();

    generateToken(new_user, res);

    res.status(201).json({
      message: "User registered successfully",
    });
  } catch (error) {
    res.status(500).json({ error: "internal server error" });
  }
};

//log in function
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ error: "invalid credentials" });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(400).json({ error: "invalid credentials" });
    }

    generateToken(user, res);

    res.status(200).json({
      _id: user._id,
      role: user.role,
    });
  } catch (error) {
    res.status(500).json({ error: "internal server error" });
  }
};

// log out function
export const logout = (req, res) => {
  try {
    res.cookie("token", "", { maxAge: 0 });
    res.status(200).json({ message: "Logged Out Successfully!" });
  } catch (error) {
    console.log(`error in log out controller ${error}`);
    res.status(500).json({ error: "Internal server error!" });
  }
};
