const localStorageKey='satr-pages-learning-v1';
const localFresh=()=>({state:{completed:[],typing:[],words:[],comprehension:[]},academy:{profile:{daily_stories:1,daily_words:10,daily_minutes:15},reviews:[],activity:[],classes:[],assignments:[],placements:[]},events:{}});
let localMemory=localFresh();
function localRead(){try{localMemory=JSON.parse(localStorage.getItem(localStorageKey))||localMemory}catch{}return JSON.parse(JSON.stringify(localMemory))}
function localWrite(d){localMemory=d;try{localStorage.setItem(localStorageKey,JSON.stringify(d))}catch{}}
const localNormalize=x=>String(x||'').normalize('NFKC').trim().toLowerCase().replace(/[.!?¿¡،؟]+$/g,'').replace(/\s+/g,' ');
async function pagesApi(path,options={}){
 const d=localRead(),s=d.state,a=d.academy,p=options.body?JSON.parse(options.body):{},now=Date.now();
 if(path==='/api/state')return {...s,user:{name:'متعلم سطر',role:'student'}};
 if(path==='/api/academy')return a;
 if(path==='/api/event'){
  if(d.events[p.eventId])return d.events[p.eventId];
  const story=storyById(p.storyId);if(!story)throw Error('القصة غير متاحة');
  let correct;
  if(p.kind==='line'){
   correct=localNormalize(p.answer)===localNormalize(story.lines[p.line]?.[0]);if(!correct)throw Error('أعد كتابة الجملة');
   if(!s.completed.some(x=>x.story_id===p.storyId&&x.line_index===p.line))s.completed.push({story_id:p.storyId,line_index:p.line});
   let t=s.typing.find(x=>x.story_id===p.storyId);if(!t){t={story_id:p.storyId,attempts:0,errors:0};s.typing.push(t)}t.attempts+=Number(p.attempts)||0;t.errors+=Number(p.errors)||0;
  }else{
   const word=wordById(p.wordId,story.lang);correct=Boolean(word)&&localNormalize(p.answer)===localNormalize(word[story.lang]);
   s.words=s.words.filter(x=>!(x.story_id===p.storyId&&x.word_id===p.wordId));s.words.push({story_id:p.storyId,word_id:p.wordId,correct:correct?1:0});
  }
  a.activity.push({kind:p.kind,story_id:p.storyId,created_at:now});const result={correct};d.events[p.eventId]=result;localWrite(d);if(typeof academy!=='undefined')academy.activity=a.activity;return result;
 }
 if(path==='/api/goals'){Object.assign(a.profile,{daily_stories:p.stories,daily_words:p.words,daily_minutes:p.minutes});localWrite(d);return {}}
 if(path==='/api/placement'){a.profile['placement_'+p.language]=p.level;a.placements.push({language:p.language,level:p.level,score:p.score,created_at:now});localWrite(d);return {}}
 if(path==='/api/comprehension'){s.comprehension.unshift({story_id:p.storyId,correct:p.correct,total:p.total,created_at:now});localWrite(d);return {}}
 if(path==='/api/review/add'||path==='/api/review/answer'){
  const word=wordById(p.wordId,p.language);if(!word)throw Error('الكلمة غير متاحة');
  let r=a.reviews.find(x=>x.language===p.language&&x.word_id===p.wordId);if(!r){r={language:p.language,word_id:p.wordId,stage:0,due_at:now,last_correct:0};a.reviews.push(r)}
  if(path.endsWith('/add')){r.due_at=now;localWrite(d);return {dueAt:now}}
  const correct=localNormalize(p.answer)===localNormalize(word[p.language]);r.stage=correct?Math.min(5,r.stage+1):0;r.due_at=now+(correct?[0,1,3,7,14,30][r.stage]*86400000:600000);r.last_correct=correct?1:0;localWrite(d);return {correct,answer:word[p.language],stage:r.stage,dueAt:r.due_at}
 }
 throw Error('هذه الميزة تتطلب خادم سطر.');
}
