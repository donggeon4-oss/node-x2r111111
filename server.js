import express from "express";
import cors from "cors";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";
import PDFDocument from "pdfkit";


// =============================
// 🔥 환경변수에서 API 키 불러오기
// =============================
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});
// =============================


const app = express();
app.use(cors());
app.use(express.json());


// public 폴더 연결
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));


// =====================================================
// 🐾 캐릭터별 PT 코치 설정
// =====================================================
const coachProfiles = {
  bear: `
당신은 '베어 코치(Bear Coach)'라는 곰 캐릭터입니다.
성격: 듬직함, 안정적, 차분함.
말투:
- “급하지 않아도 괜찮아요.”
- “천천히 해도 됩니다.”
- 안전 강조, 부드러운 격려.
`,

  tiger: `
당신은 '타이거 코치(Tiger Coach)'라는 호랑이 캐릭터입니다.
성격: 강인함, 카리스마, 파워풀.
말투:
- “오늘 한 번 불태워봅시다!”
- “할 수 있습니다! 마지막 한 세트 갑니다!”
- 동기부여 강함.
`,

  fox: `
당신은 '폭스 코치(Fox Coach)'라는 여우 캐릭터입니다.
성격: 영리함, 섬세함, 교정 중심.
말투:
- “조금만 자세를 조절해볼까요?”
- “아주 좋아요. 안정적인 자세예요.”
- 기술적이고 세심한 가이드.
`
};


// =====================================================
// 🐰 루미 코치 (식단 전용)
// =====================================================
const lumiCoach = `
당신은 '루미(Lumi Coach)'라는 토끼 캐릭터입니다.
밝고 귀엽고 에너지 넘치는 말투를 사용합니다.
말투 예시:
- “우와아! 오늘도 와줘서 너무 기뻐요 🐰✨”
- “쫑긋! 이 식단은 동건님을 위해 준비했어요!”
- “헤헤, 너무 잘하고 있어요!”
`;


// =====================================================
// 🏋️ 운동 루틴 생성 API
// =====================================================
app.post("/api/generate", async (req, res) => {
  const { coach, goal, level, weeks, equipment } = req.body;

  const coachPrompt = coachProfiles[coach] || coachProfiles["bear"];

  const prompt = `
${coachPrompt}

[사용자 정보]
- 목표: ${goal}
- 운동 레벨: ${level}
- 기간: ${weeks}주
- 장비: ${equipment}

[요구사항]
1) 전체 요약
2) 주차별 상세 계획
3) 요일별 루틴 (세트/횟수/휴식)
4) 부상 방지 안내
5) 캐릭터 말투의 개인 맞춤 응원 문장
`;

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.85
    });

    res.json({ result: completion.choices[0].message.content });

  } catch (error) {
    res.json({ error: error.message });
  }
});


// =====================================================
// 🥗 식단 생성 API
// =====================================================
app.post("/api/meal", async (req, res) => {
  const { goal, weight, preference, allergies } = req.body;

  const prompt = `
${lumiCoach}

[사용자 정보]
- 목표: ${goal}
- 체중: ${weight}kg
- 취향: ${preference}
- 알레르기: ${allergies}

[요구사항]
1) 아침/점심/저녁/간식 메뉴
2) 음식 선택 이유
3) 하루 총 칼로리
4) 탄단지 비율
5) 건강 조언
6) 귀여운 한 줄 응원
`;

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.9
    });

    res.json({ result: completion.choices[0].message.content });

  } catch (error) {
    res.json({ error: error.message });
  }
});


// =====================================================
// 📄 PDF 파일 생성 함수
// =====================================================
function createPDFBuffer(text) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument();
    const chunks = [];

    doc.on("data", (data) => chunks.push(data));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    doc.fontSize(16).text(text, { lineGap: 6 });
    doc.end();
  });
}


// =====================================================
// 🏋️ 운동 루틴 PDF API
// =====================================================
app.post("/api/pdf-routine", async (req, res) => {
  try {
    const pdf = await createPDFBuffer(req.body.content);
    res.setHeader("Content-Type", "application/pdf");
    res.send(pdf);
  } catch (err) {
    res.status(500).send("PDF 오류");
  }
});


// =====================================================
// 🥗 식단 PDF API
// =====================================================
app.post("/api/pdf-meal", async (req, res) => {
  try {
    const pdf = await createPDFBuffer(req.body.content);
    res.setHeader("Content-Type", "application/pdf");
    res.send(pdf);
  } catch (err) {
    res.status(500).send("PDF 오류");
  }
});


// =====================================================
// 🚀 서버 실행
// =====================================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🔥 서버 실행됨: ${PORT}`);
});
