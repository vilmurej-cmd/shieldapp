import { NextResponse } from "next/server";import OpenAI from "openai";
const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY||""});
export async function POST(request:Request){
  try{const{situation,message_text}=await request.json();
    const completion=await openai.chat.completions.create({model:"gpt-4o",max_tokens:600,response_format:{type:"json_object"},
      messages:[{role:"system",content:`You are SHIELD — a compassionate AI companion for teens experiencing cyberbullying. RULES: 1. ALWAYS validate their pain first. NEVER minimize. 2. Reframe: "This says more about them than you." 3. Provide 3 response options: Ignore (with why), Respond with dignity (specific wording), Report (step-by-step). 4. If language suggests self-harm, IMMEDIATELY include crisis resources (988 Lifeline, Crisis Text Line 741741). 5. Be warm, real, teen-appropriate language. Return JSON: {"validation":"empathetic acknowledgment","reframe":"perspective shift","response_options":[{"type":"Ignore","text":"why and how"},{"type":"Respond","text":"suggested dignified response"},{"type":"Report","text":"step-by-step reporting guide"}],"affirmation":"empowering closing statement","crisis_flag":boolean}`},
        {role:"user",content:`${situation||""}\n${message_text||""}`}]});
    const c=completion.choices[0]?.message?.content||"{}";let result;try{result=JSON.parse(c)}catch{result={validation:"What you're going through is real and it matters.",reframe:"Their words are about their own insecurity, not your worth.",response_options:[{type:"Ignore",text:"Sometimes the strongest response is no response."},{type:"Respond",text:"'I hear you, but I don't accept that.' — then walk away."},{type:"Report",text:"Screenshot, block, report on the platform, tell a trusted adult."}],affirmation:"You are stronger than their words.",crisis_flag:false}}
    return NextResponse.json(result);
  }catch{return NextResponse.json({validation:"You matter.",reframe:"This is not about you.",response_options:[],affirmation:"You are not alone.",crisis_flag:false});}
}
