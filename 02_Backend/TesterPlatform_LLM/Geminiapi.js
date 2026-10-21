import 'dotenv/config'
import { GoogleGenAI } from "@google/genai";
import readlineSync from 'readline-sync';

// const ai = new GoogleGenAI({apikey:process.env.GEMINI_API_KEY});  // behind the seen work this pattern
const ai = new GoogleGenAI({});


// const interaction = await ai.interactions.create({
//   model: "gemini-3.8-flash",
//   input: "Who is the prime minister of india",
// });
// console.log(interaction.output_text);


                 // take input from terminal 


const history = []

async function chatApp(question) {

  // User question history mein add
  history.push({
    type: "user_input",
    content: [
      {
        type: "text",
        text: question,
      },
    ],
  });

  const interaction = await ai.interactions.create({
    model: "gemini-3.8-flash",
    store: false,
    input: history,
  });

  const answer =
    interaction.steps.at(-1).content[0].text;

  // Gemini response history mein add
  history.push(...interaction.steps);

  console.log("Gemini:", answer);
}

while(true){
  const question  = readlineSync.question("Ask me anything ---> ")

  if (question === "exit") {
    break;
  }

  await chatApp(question)
}