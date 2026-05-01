import express from "express"
import dotenv from "dotenv";
import morgan from "morgan";
import router from "./routes/authRoute.js";
import errorHandler from "./middlewares/errorMiddleware.js";

dotenv.config();
const app = express()
const port = process.env.PORT || 3000;

app.use(morgan("dev"));
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use("/crud", router)
app.use(errorHandler)


app.listen(port, () => {
    console.log(`server is ruunig on port ${port}`);
})

















