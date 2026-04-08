import 'dotenv/config';
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function* generationAI(model, prompt) {
  const model = genAI.getGenerativeModel({ model: model });
  const result = await model.generateContentStream(prompt);

  for await (const chunk of result.stream) {
    const chunkText = chunk.text();
    yield chunkText; // return은 청크 단위로 반환 불가능함 yield을 사용하여 청크단위로 반환 가능
  }
}

export default generationAI;