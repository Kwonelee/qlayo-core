import {useEffect,useRef,useState} from 'react';

export function parseAngleDraft(raw:string):number|null{
 const text=raw.trim().replace(/[−–－]/g,'-').replace(/[,，．]/g,'.');
 if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text))return null;
 const degrees=Number(text);
 return Number.isFinite(degrees)?degrees:null;
}

/** Keep the text and caret intact while typing a signed angle, with live preview on valid drafts. */
export function AngleInput({label,value,onCommit,onEnter,live=true}:{
 label:string;value:number;onCommit:(value:number)=>void;onEnter?:()=>void;live?:boolean;
}){
 const [draft,setDraft]=useState<string>();
 const ownCommit=useRef(false);
 const startValue=useRef<number|undefined>(undefined);
 const cancelled=useRef(false);

 useEffect(()=>{
  if(ownCommit.current){ownCommit.current=false;return;}
  setDraft(undefined);
 },[value]);

 const commit=(degrees:number)=>{
  ownCommit.current=true;
  onCommit(degrees);
  queueMicrotask(()=>{ownCommit.current=false;});
 };

 return <input type="text" inputMode="decimal" data-1p-ignore="true" aria-label={label}
  value={draft??String(Number(value.toFixed(2)))}
  onFocus={()=>{
   cancelled.current=false;
   startValue.current=value;
  }}
  onChange={event=>{
   const raw=event.currentTarget.value;
   setDraft(raw);
   if(live){
    const degrees=parseAngleDraft(raw);
    if(degrees!==null)commit(degrees);
   }
  }}
  onBlur={event=>{
   if(!cancelled.current&&draft!==undefined){
    const degrees=parseAngleDraft(event.currentTarget.value);
    if(degrees!==null)commit(degrees);
   }
   cancelled.current=false;
   startValue.current=undefined;
   setDraft(undefined);
  }}
  onKeyDown={event=>{
   if(event.key==='Escape'){
    event.preventDefault();
    event.stopPropagation();
    cancelled.current=true;
    if(live&&startValue.current!==undefined&&Math.abs(startValue.current-value)>1e-9){
     commit(startValue.current);
    }
    setDraft(undefined);
    event.currentTarget.blur();
    return;
   }
   if(event.key==='Enter'){
    event.preventDefault();
    event.currentTarget.blur();
    onEnter?.();
   }
  }}/>;
}
