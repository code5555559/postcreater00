import User from "../models/user.js";

export const getAllUsers = async (req, res) => {
    try {

        const users = await User.find({}, '-password'); // Exclude password field

        res.status(200).json(users);
        
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
}

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await user.deleteOne();
    res.status(200).json({ message: "User deleted successfully" });

    
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};