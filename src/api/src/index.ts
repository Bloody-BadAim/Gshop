import express, { Express } from "express";
import { config } from "dotenv";
import cors from "cors";
import session from "express-session";
import { router } from "./routes";
import path from "path";

export const app: Express = express();

config();
config({ path: ".env.local", override: true });

app.use("/public", express.static(path.join(__dirname, "public")));
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));

app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || "secret",
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }, // Change to true if using https
}));

app.use("/", router);

const port: number = (process.env.PORT || 8080) as number;

app.listen(port, () => {
    console.log(`API is running on http://localhost:${port}`);
});

export default app;
