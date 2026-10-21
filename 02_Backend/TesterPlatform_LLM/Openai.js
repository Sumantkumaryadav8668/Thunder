import 'dotenv/config'

import OpenAI from "openai";
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY});

const response = await client.responses.create({
  model: "gpt-6-astra",
  input: "who is the chief minister of jharkhand?",
});

console.log(response.output_text);