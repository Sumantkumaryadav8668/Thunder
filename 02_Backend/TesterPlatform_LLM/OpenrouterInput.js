import 'dotenv/config'
import { OpenRouter } from "@openrouter/sdk";
import readlineSync from 'readline-sync';   // take input from terminal

const client = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

const chatHistory = []       // all chat are store in the array with chating ai

async function chatApp(question) {

    const completion = await client.chat.send({
    chatRequest: {
        model: "openrouter/free",
        messages: [
            ...chatHistory,
        {
            role: "user",
            content: question,
        },
        ],
        // max_tokens: 100,
    },
});

chatHistory.push({role:"user",content: question})
chatHistory.push({role:"assistant",content:completion.choices[0].message.content})

console.log(completion.choices[0].message.content);
    
}


while(true){
    const question = readlineSync.question("Ask me Anything ----> ")
    await chatApp(question)
}