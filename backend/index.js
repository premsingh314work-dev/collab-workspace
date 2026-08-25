import express from "express";
import { startServer } from "./libs/database.js";
import Authrouter from "./routers/auth.router.js";
import Docrouter from "./routers/document.router.js";

import cookieParser from "cookie-parser";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cookieParser());
app.use(express.json());

app.use("/api/docs", Docrouter);
app.use("/api/auth", Authrouter);

app.get("/", (req, res) => {
  res.send("Hello User. i am here you you!");
});

async function startApp() {
  try {
    await startServer();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}/`);
    });
  } catch (error) {
    console.error("Failed to start application:", error);
  }
}
startApp();
