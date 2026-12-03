import User from "../models/User.js";
import { signToken } from "../middleware/auth.js";

// POST /api/users/register
export const registerUser = async (req, res) => {
  try {
    // Extract user information from request body
    const { username, email, password } = req.body;

    // Check if username or email already exists
    const existingUser = await User.findOne({
      $or: [{ username }, { email }],
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Username or email already exists.",
      });
    }

    // Create a new user
    const user = await User.create({
      username,
      email,
      password,
    });

    // Generate JWT
    const token = signToken(user);

    // Return token and user information
    res.status(201).json({
      message: "User registered successfully!",
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
      },
    });

  } catch (err) {
    res.status(400).json({
      message: "Error registering user.",
    });
  }
};