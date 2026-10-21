                  // complex this code of Openrouter defficult to read 
import dotenv from "dotenv"
dotenv.config();

// // fatch the openrouter api keys
// const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
//   method: 'POST',
//   headers: {
//     Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
//     'Content-Type': 'application/json',
//   },
//   body: JSON.stringify({
//     model: '~openai/gpt-latest',
//     messages: [
//       {
//         role: 'user',
//         content: 'What is the OS?',
//       },
//     ],
//     max_tokens: 1000
//   }),
// });

// const result  = await response.json()
// console.log(result.choices[0].message.content)


                 // Simplefy the this code of Openrouter  


import { OpenRouter } from "@openrouter/sdk";

const client = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

const completion = await client.chat.send({
  chatRequest: {
    model: "openrouter/free",
    messages: [
      {
        role: "user",
        content: "who is the education minister of india?",
      },
    ],
    max_tokens: 100,
  },
});

console.log(completion.choices[0].message.content);