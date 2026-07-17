const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());        // allow browser requests
app.use(express.json());

const responses = {
  hello: "Hi there! How can I help you?",
  bye: "Goodbye! Have a great day!",
  thanks: "You're welcome! 😊",
  help: "I can answer simple questions. Try saying 'joke' or 'time'.",
  joke: "Why don’t programmers like nature? Too many bugs! 🐛",
 "Tell me some shayri": "Please tell what type of shayri you want from me funny or sad or simple",
 shayri: "Please tell what type of shayri you want from me funny or sad or simple",

};


let userName = "";

app.post("/chat", (req, res) => {
  const userMessage = req.body.message.toLowerCase();
  let reply = "I didn’t understand that.";

  for (const key in responses) {
    if (userMessage.includes(key)) {
      reply = responses[key];
      break;
    }
  }

  if (userMessage.startsWith("my name is")) {
    userName = userMessage.replace("my name is", "").trim();
    reply = `Nice to meet you, ${userName}!`;
  } else if (userMessage.includes("who am i")) {
    reply = userName ? `You are ${userName}.` : "I don’t know your name yet!";
  }
 
if (userMessage.includes()) {
    reply = ""
  } 
  

// if (userMessage.includes("relatable")) {
//  reply =     "Yehi bahot hai ke dil use dhoondh laya hai, Kisike sath sahi vo nazar toh aaya hai, Kaha aake rukne the raaste, kaha mod tha use bhool Jaa, Vo jo mil gaya use yaad rakh, Vo jo nahi mila use bhool Jaa. Vo jo tere naseeb ki baarishein thi kisi aur chhat par baras gayi, Dil e bekhabar meri baat sun use bhool jaa, use bhool jaa"    
//   }

  
 if (userMessage.includes("funny")) {
  const funny1 = [
    "Mohabbat bhi Wi-Fi jaisi ho gayi hai, Signal ho to sab apne lagte hain, Password maango to pata chalta hai, Connection kisi aur ke naam pe hai!",
    "Diet karne ka iraada roz banata hoon, Gym ka bag bhi saath le jaata hoon, Bas dikkat itni si hai yaaron, Gym ke saamne samose wala mil jaata hai!",
    "Dil tootne ka gham na kar mere dost, Recharge khatam hone se zyada dard nahi hota, Pyaar toh phir bhi mil jaata hai, Free Wi-Fi har jagah nahi hota!"
  ];
  reply = funny1[Math.floor(Math.random() * funny1.length)];  }

  else if (userMessage.includes("sad")) {
  const sad1 = [
  
    "Kuch rishte waqt ke saath badal jaate hain, Kuch log yaadon mein hi reh jaate hain, Hum muskura to dete hain sabke saamne, Par kuch aansu sirf raat ko nazar aate hain.",
    "Kisi ko paana hi mohabbat nahi hoti, Kisi ko khokar bhi chaha jaata hai, Muskurahat toh chehre ki aadat ban jaati hai, Dard dil mein hi chupaya jaata hai."
  ];
  reply = sad1[Math.floor(Math.random() * sad1.length)];  }

  else if (userMessage.includes("simple")) {
  const simple1 = [
    "Chhoti si zindagi hai, Har pal hans kar jeeyo, Jo tumhare hain, Unhe dil se apna samjho",
    "Muskaan ki koi keemat nahi hoti, Rishton ki koi had nahi hoti, Log toh mil jaate hain har mod par, Har koi apna nahi hota.",
    "Dua hai har subah khushiyon se bhari ho, Har shaam sukoon se guzre, Jo sapne tum dekho, Woh ek din zaroor poore hon"
  ];
  reply = simple1[Math.floor(Math.random() * simple1.length)];  }


  if (userMessage.includes("relatable")) {
 
           reply =     "Yehi bahot hai ke dil use dhoondh laya hai, Kisike sath sahi vo nazar toh aaya hai, Kaha aake rukne the raaste, kaha mod tha use bhool Jaa, Vo jo mil gaya use yaad rakh, Vo jo nahi mila use bhool Jaa. Vo jo tere naseeb ki baarishein thi kisi aur chhat par baras gayi, Dil e bekhabar meri baat sun use bhool jaa, use bhool jaa"    
  }
 







if (userMessage.includes("current time" || "Tell me current time")) {
  reply = "The current time is " + new Date().toLocaleTimeString();
} else if (userMessage.includes("joke")) {
  const jokes = [
    "Why do Java developers wear glasses? Because they don’t see sharp!",
    "Debugging: Removing the needles from the haystack.",
    "I told my computer I needed a break, and it froze!"
  ];
  reply = jokes[Math.floor(Math.random() * jokes.length)];
}
  res.json({ reply });
});


app.listen(3000, () => console.log("Chatbot running on http://localhost:3000"));
