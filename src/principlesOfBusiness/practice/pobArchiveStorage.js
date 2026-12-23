// Unscoped legacy answers have no reliable owner. Never import them into a student's account.
const answerKey=(id,userId)=>`spark:pob:archive:answers:${userId||"guest"}:${id}`;
export const viewKey=(id,userId)=>`spark:pob:archive:view:${userId||"guest"}:${id}`;

function readObject(key){
 try{
  const item=JSON.parse(localStorage.getItem(key)||"null");
  return item&&typeof item==="object"&&!Array.isArray(item)?item:{};
 }catch{return {}}
}
export const readAnswers=(id,userId)=>readObject(answerKey(id,userId));
export const readView=(id,userId)=>readObject(viewKey(id,userId));
export function saveAnswers(id,userId,answers){
 try{localStorage.setItem(answerKey(id,userId),JSON.stringify(answers))}catch{}
}
