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


 // Login an existing user
export const login = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });

    if (!user || !user.password) {
      return res.status(400).json({
        message: "Invalid email or password.",
      });
    }

    const correctPw = await user.isCorrectPassword(req.body.password);

    if (!correctPw) {
      return res.status(400).json({
        message: "Invalid email or password.",
      });
    }

    // Generate a JWT
    const token = signToken(user);

    return res.status(200).json({
      message: "Login successful!",
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
      },
    });

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Error logging in.",
    });
  }
};


// Get the currently authenticated user
// getCurrentUser: identifies the user who has an authenticated session
export const getCurrentUser = (req, res) => {

    // Return the user information decoded from the JWT
    return res.status(200).json({
        user: req.user
    });
};