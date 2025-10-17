// server.js (Render-ready)
import express from "express";
import cors from "cors";

// Routers
import caregiversRouter from "./routes/caregivers.js";
import seniorsRouter from "./routes/seniors.js";
import reservationsRouter from "./routes/reservations.js";

// Swagger
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger.js";

const app = express();

// ---------- Render / Env ----------
const PORT = Number(process.env.PORT || 4000);

// 쉼표로 구분한 허용 오리진 목록 (환경변수 FRONTEND_ORIGINS 사용)
// 예시: FRONTEND_ORIGINS="https://aihackerton.github.io,https://hackerton-frontend.github.io,http://localhost:5173"
const ALLOWED_ORIGINS = (process.env.FRONTEND_ORIGINS || "")
  .split(",")
  .map(s => s.trim())
  .filter(Boolean);

// 기본 허용 (개발 편의)
const DEFAULT_ORIGINS = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://aihackerton.github.io",          // Org GitHub Pages
];

const ORIGINS = [...new Set([...DEFAULT_ORIGINS, ...ALLOWED_ORIGINS])];

// ---------- CORS ----------
const corsOptions = {
  origin(origin, cb) {
    // 서버-서버 호출이나 curl 등 Origin 없는 경우 허용
    if (!origin) return cb(null, true);
    const ok = ORIGINS.includes(origin);
    if (ok) return cb(null, true);
    return cb(new Error(`CORS blocked: ${origin}`), false);
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: false, // 토큰/쿠키 안 쓰면 false; 쿠키 필요 시 true로 변경
  maxAge: 86400,
};

app.use(cors(corsOptions));
// Preflight
app.options("*", cors(corsOptions));

// ---------- Middlewares ----------
app.use(express.json());

// ---------- Swagger ----------
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get("/docs.json", (req, res) => res.json(swaggerSpec));

// ---------- Health ----------
app.get("/", (req, res) => {
  res.json({
    ok: true,
    service: "caregiver-backend",
    docs: "/docs",
    origins: ORIGINS,
  });
});

// ---------- APIs ----------
app.use("/api/caregivers", caregiversRouter);
app.use("/api/seniors", seniorsRouter);
app.use("/api/reservations", reservationsRouter);

// ---------- 404 ----------
app.use((req, res) => {
  res.status(404).json({ message: "Not Found", path: req.originalUrl });
});

// ---------- Error Handler ----------
app.use((err, req, res, next) => {
  // eslint-disable-next-line no-console
  console.error("❌ Error:", err?.message || err);
  const status = err.status || 500;
  res.status(status).json({
    message: err.message || "Internal Server Error",
  });
});

// ---------- Start ----------
app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📘 Swagger UI: http://localhost:${PORT}/docs`);
});

export default app;
