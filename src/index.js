import express from "express"
import dotenv from "dotenv";
import morgan from "morgan";
import router from "./routes/authRoute.js";
import errorHandler from "./middlewares/errorMiddleware.js";
import path from "path";
import cookieParser from "cookie-parser";
import { fileURLToPath } from "url";
import setLogger from "./utils/logger.js";
const logger = setLogger()
// import redisClient from "./config/redish.config.js";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config();

const app = express()
const port = process.env.PORT || 3000;

app.use(morgan("dev"));
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())

app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))
app.use(express.static(path.join(__dirname, "views")));
app.use("/crud", router)


// Put this before app.use(errorHandler)

app.get("/register", (req, res) => {
    try {

        res.render("auth/register");
    } catch (err) {
        console.error("Render Error:", err);
        res.send("Error rendering page: " + err.message);
    }
});

app.use(errorHandler)

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
})

















