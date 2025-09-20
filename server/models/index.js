import mongoose from "mongoose";

export const dbConnection = () => {
    try {
        mongoose.connect(
            process.env.MONGODB_URI
        );
        console.log("Database connected successfully");
    } catch (error) {
        console.error("error connecting to database", error);
    }
};
