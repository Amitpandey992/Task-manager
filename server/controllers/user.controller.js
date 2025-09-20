import { User } from "../models/user.model.js";

export class UserController {
    static async getUser(req, res) {
        try {
            const user = await User.findById(req.params.id).select("-password");
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            res.json(user);
        } catch (error) {
            res.status(500).json({
                message: "Server error",
                error: error.message,
            });
        }
    }

    static async getAllUser(req, res) {
        try {
            const users = await User.find({
                _id: { $ne: req.user._id },
            }).select("-password");
            res.json(users);
        } catch (error) {
            res.status(500).json({
                message: "Server error",
                error: error.message,
            });
        }
    }
}
