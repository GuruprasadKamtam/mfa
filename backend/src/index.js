import express from "express";
import session from "express-session";
import passport from "passport";
import dotenv from "dotenv";
import cors from "cors";
import dbConnect from "./config/dbConnect.js";
import authRoutes from "./routes/authRoutes.js";
import "./config/passportConfig.js";
dotenv.config();

const app = express();

// middlewares
const corsOptions = {
  origin: ["http://localhost:3001"],
  credentials: true,
};

dbConnect();
app.use(cors(corsOptions));
app.use(express.json({ limit: "100mb" }));
app.use(express.urlencoded({ limit: "100mb", extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60, // 1 hour
    },
  })
);

// ✅ Passport middlewares (THIS IS THE KEY)
app.use(passport.initialize());
app.use(passport.session());

//routes
app.use('/api/auth',authRoutes);

// listen
app.listen(process.env.PORT, () => {
  console.log(`server started at ${process.env.PORT}`);
});
