// routes/caregivers.js
import { Router } from "express";
import { listCaregivers } from "../controllers/caregiversController.js";

const router = Router();

/**
 * @openapi
 * /api/caregivers:
 *   get:
 *     tags:
 *       - Caregivers
 *     summary: 요양사 리스트 조회
 *     description: 더미데이터로 관리 중인 요양사 배열(JSON) 반환
 *     responses:
 *       200:
 *         description: 요양사 리스트
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CaregiverList'
 */
router.get("/", listCaregivers);

export default router;
