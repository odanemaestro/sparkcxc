import React,{useEffect,useState} from "react";

// Keep the library and its Back action usable if a paper or workspace fails to download.
export default function PobPracticeResource({load,label,...props}){
 const [attempt,setAttempt]=useState(0);
 const [resource,setResource]=useState(null);
 useEffect(()=>{
  let active=true;
  load().then(module=>{
   if(active)setResource({Component:module.default});
  }).catch(()=>{if(active)setResource({error:true})});
  return ()=>{active=false};
 },[load,attempt]);
 if(resource?.error)return <div className="pob-exam-card">
  <p role="alert">We couldn’t open {label}. Check your connection and try again.</p>
  <button type="button" className="pob-primary" onClick={()=>{setResource(null);setAttempt(n=>n+1)}}>Try again</button>
  {props.onBack&&<button type="button" className="secondary" onClick={props.onBack}>Back to practice</button>}
 </div>;
 if(!resource)return <p role="status">Opening {label}…</p>;
 const {Component}=resource;
 return <Component {...props}/>;
}
