// swagger.js
import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Caregiver Backend API",
      version: "1.0.0",
      description:
        "요양사 리스트, 노인 정보 조회, 병원기록/복용기록 등록을 위한 간단한 API",
    },
    servers: [{ url: "http://localhost:4000" }],
    components: {
      schemas: {
        Caregiver: {
          type: "object",
          properties: {
            이름: { type: "string", example: "김요양" },
            연락처: { type: "string", example: "010-1111-2222" },
            주소: { type: "string", example: "서울시 강남구" },
          },
          required: ["이름", "연락처", "주소"],
        },
        CaregiverList: {
          type: "array",
          items: { $ref: "#/components/schemas/Caregiver" },
        },
        HospitalRecord: {
          type: "object",
          properties: {
            증상: { type: "string", example: "복통" },
            병원이름: { type: "string", example: "한빛내과" },
            timestamp: {
              type: "string",
              format: "date-time",
              example: "2025-09-27T15:00:12.345Z",
            },
          },
          required: ["증상", "병원이름"],
        },
        MedicationRecord: {
          type: "object",
          properties: {
            약품명: { type: "string", example: "비스타민" },
            용량: { type: "string", nullable: true, example: "1정" },
            timestamp: {
              type: "string",
              format: "date-time",
              example: "2025-09-27T15:00:12.345Z",
            },
          },
          required: ["약품명"],
        },
        SeniorDetail: {
          type: "object",
          properties: {
            병원기록: {
              type: "array",
              items: { $ref: "#/components/schemas/HospitalRecord" },
            },
            복용기록: {
              type: "array",
              items: { $ref: "#/components/schemas/MedicationRecord" },
            },
          },
          required: ["병원기록", "복용기록"],
        },
        // { 이름: SeniorDetail } 형태를 표현
        SeniorDetailMap: {
          type: "object",
          additionalProperties: { $ref: "#/components/schemas/SeniorDetail" },
          example: {
            홍길동: {
              병원기록: [
                {
                  증상: "어지러움",
                  병원이름: "서울내과",
                  timestamp: "2025-09-20T09:00:00.000Z",
                },
              ],
              복용기록: [
                {
                  약품명: "아스피린",
                  용량: "100mg",
                  timestamp: "2025-09-21T08:00:00.000Z",
                },
              ],
            },
          },
        },
        MessageWithSenior: {
          type: "object",
          properties: {
            message: { type: "string", example: "병원기록 등록 완료" },
          },
          additionalProperties: { $ref: "#/components/schemas/SeniorDetail" },
          example: {
            message: "병원기록 등록 완료",
            홍길동: {
              병원기록: [],
              복용기록: [],
            },
          },
        },
        ErrorMessage: {
          type: "object",
          properties: {
            message: { type: "string", example: "필수 필드 누락: '증상', '병원이름'이 필요합니다." },
          },
          required: ["message"],
        },
      },
    },
  },
  // ✅ JSDoc 경로: 라우트 파일에 붙인 주석을 읽어서 문서화
  apis: ["./routes/*.js"],
};

export const swaggerSpec = swaggerJSDoc(options);
