// import express from "express";
// import cors from "cors";
// import helmet from "helmet";
// import morgan from "morgan";
// import cookieParser from "cookie-parser";
// import rateLimit from "express-rate-limit";
// import mongoSanitize from "express-mongo-sanitize";
// import hpp from "hpp";

// const app = express();

// // 1. Security Headers
// app.use(helmet());

// // 2. Rate Limiting
// app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// // 3. CORS
// app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));

// // 4. Sanitization & Pollution Protection
// app.use(mongoSanitize());
// app.use(hpp());

// // 5. Parsers
// app.use(express.json({ limit: "10kb" }));
// app.use(express.urlencoded({ extended: true, limit: "10kb" }));
// app.use(cookieParser());

// if (process.env.NODE_ENV === "development") app.use(morgan("dev"));

// app.get("/", (req, res) => res.json({ message: "API Secure" }));

// export default app;


import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import mongoSanitize from "@exortek/express-mongo-sanitize";
import hpp from "hpp";

const app = express();



// Security headers
app.use(helmet());

// CORS
// 3. CORS Configuration
const allowedOrigins = [
  "https://auren-school-admin-live.vercel.app",
    "https://auren-school-live.vercel.app",
    "https://www.aureninternationalschool.com",
      "https://auren-school-live-j6s000rm8-auren-school-live.vercel.app",
    "https://admin.aureninternationalschool.com",
    "https://aureninternationalschool.com",
  ...(process.env.CLIENT_URL || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
];

// Remove duplicate origins
const uniqueOrigins = [...new Set(allowedOrigins)];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header (Postman, curl, etc.)
      if (!origin) {
        return callback(null, true);
      }

      // Allow configured frontend origins
      if (uniqueOrigins.includes(origin)) {
        return callback(null, true);
      }

      // Allow localhost origins only in development
      if (
        process.env.NODE_ENV === "development" &&
        (
          origin.startsWith("http://localhost:") ||
          origin.startsWith("http://127.0.0.1:")
        )
      ) {
        return callback(null, true);
      }

      return callback(new Error(`CORS: Origin ${origin} not allowed`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "X-Requested-With",
    ],
  })
);

// Rate limiting
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: process.env.NODE_ENV === "production" ? 200 : 2000,
  })
);

// Sanitization
app.use(mongoSanitize());
app.use(hpp());

// Parsers
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));
app.use(cookieParser());

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.get("/", (req, res) => {
  res.json({ message: "API Secure" });
});

export default app;