import {timingSafeEqual} from 'node:crypto';
import {units} from '../public/curriculum.js';
const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
function same(a,b){if(typeof a!=='string'||typeof b!=='string')return false;const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y)}
const modes={story:'Write an original, simple 4-sentence story using all three English words; then ask two vocabulary comprehension questions.',quiz:'Create three short fill-in-the-gap sentences, one for each word, followed by a separate answer key at the end.',explain:'Explain each word in simple English, include the provided translation and one short original English example sentence.'};
// Best-effort instance-level throttling. A school pilot should also configure provider/project quotas and external rate limiting.
let windowStart=Date.now(),requests=0;
export async function POST(request){
 const key=process.env.OPENAI_API_KEY,model=process.env.OPENAI_MODEL,code=process.env.AI_CLASS_CODE;
 if(!key||!model||!code)return reply({error:'Live AI is not configured. Ask your teacher to enable it, or use Create practice.'},503);
 let body;
 try {const raw=await request.text();if(raw.length>2048)return reply({error:'Request too large.'},413);body=JSON.parse(raw)}catch{return reply({error:'Invalid request.'},400)}
 if(!body||!same(body.code,code))return reply({error:'The teacher access code is missing or incorrect.'},403);
 const unit=units.find(u=>u.id===body.unit), mode=modes[body.mode], lang=body.lang;
 if(!unit||!Object.hasOwn(modes,body.mode)||!['ru','kk'].includes(lang)||!Array.isArray(body.ids)||body.ids.length!==3||new Set(body.ids).size!==3)return reply({error:'Select a valid vocabulary activity.'},400);
 const selected=body.ids.map(id=>unit.words.find(w=>w.id===id));if(selected.some(w=>!w))return reply({error:'Invalid vocabulary selection.'},400);
 if(Date.now()-windowStart>=60000){windowStart=Date.now();requests=0}if(requests>=12)return reply({error:'Too many requests. Please try again in a minute.'},429);requests++;
 try{
  const r=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({model,input:[{role:'developer',content:'You are a Grade 5 English vocabulary exercise generator for a teacher-supervised school application. Keep output short, age-appropriate, curriculum-focused, friendly and educational. Never ask learners for personal information. No unrelated themes. Plain text only. Follow the fixed activity instruction.'},{role:'user',content:JSON.stringify({topic:unit.title,difficulty:'A1-A2',activity:mode,words:selected.map(w=>({word:w.word,translation:w[lang]}))})}],max_output_tokens:500,store:false}),signal:AbortSignal.timeout(25000)});
  if(!r.ok)return reply({error:'The AI service could not respond. Ask your teacher to check the configuration.'},502);
  const data=await r.json(); const text=(data.output||[]).flatMap(x=>x.type==='message'?x.content||[]:[]).filter(x=>x.type==='output_text').map(x=>x.text).join('\n').trim();
  if(!text)return reply({error:'No practice was generated. Try again later.'},502);
  return reply({text});
 }catch{return reply({error:'Live AI is temporarily unavailable. Try local practice instead.'},502)}
}
