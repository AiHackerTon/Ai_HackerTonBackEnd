// server.js
import express from "express";
import cors from "cors";

// Routers
import caregiversRouter from "./routes/caregivers.js";
import seniorsRouter from "./routes/seniors.js";
import reservationsRouter from "./routes/reservations.js"; // 병원 예약 API

// Swagger
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger.js";

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(
  cors({
    origin: true, // 개발 단계: 어떤 Origin이든 허용
    credentials: false,
  })
);
app.use(express.json());

// Swagger UI & Raw spec
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get("/docs.json", (req, res) => res.json(swaggerSpec));

// Health check
app.get("/", (req, res) => {
  res.json({ ok: true, service: "caregiver-backend", docs: "/docs" });
});

// API routes
app.use("/api/caregivers", caregiversRouter);
app.use("/api/seniors", seniorsRouter);
app.use("/api/reservations", reservationsRouter); // 병원 예약

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Not Found", path: req.originalUrl });
});

// Error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error("❌ Error:", err);
  const status = err.status || 500;
  res.status(status).json({
    message: err.message || "Internal Server Error",
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📘 Swagger UI: http://localhost:${PORT}/docs`);
});

export default app; // (테스트 시 사용 선택)
