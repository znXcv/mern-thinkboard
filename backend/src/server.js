import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import connectDB from "./config/db.js";
import config from "./config/config.js";
import rateLimiter from "./middlewares/rateLimiter.js";
import cors from "cors";

const app = express();

//Middleware
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.urlencoded({ extended: false }));
app.use(rateLimiter);

//Routes
app.use("/api/notes", notesRoutes);

connectDB().then(() => {
  app.listen(config.PORT, () => {
    console.log(`Server started on http://localhost:${config.PORT}`);
  });
});
