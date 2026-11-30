import {useState} from 'react';

/** Keep the text and caret intact until the user finishes typing a signed angle. */
export function AngleInput({label,value,onCommit,onEnter}:{
 label:string;value:number;onCommit:(value:number)=>void;onEnter?:()=>void;
}){
 const [draft,setDraft]=useState<string>();
 return <input type="text" inputMode="decimal" data-1p-ignore="true" aria-label={label}
  value={draft??String(Number(value.toFixed(2)))}
  onChange={event=>setDraft(event.currentTarget.value)}
  onBlur={event=>{
   const text=event.currentTarget.value.trim().replace('−','-').replace(',','.');
   if(draft!==undefined&&/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)){
    const degrees=Number(text);
    if(Number.isFinite(degrees))onCommit(degrees);
   }
   setDraft(undefined);
  }}
  onKeyDown={event=>{
   if(event.key==='Enter'){
    event.preventDefault();
    event.currentTarget.blur();
    onEnter?.();
   }
  }}/>;
}
