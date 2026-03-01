import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bookRoute  from "./route/book.route.js"
import cors from "cors"
import userRoute from "./route/user.route.js"
const app = express();
app.use(cors());

app.use(express.json());
dotenv.config();

const PORT = 4000;
const URL = process.env.MongoDBURL;

try {
    mongoose.connect(URL);
    console.log("connected to mongoDB");
} catch (error) {
    console.log("Error: ",error);
}

app.use("/book",bookRoute);
app.use("/user",userRoute);

app.listen(PORT, () => {
    console.log(`Server is listenon port ${PORT}`);
});
