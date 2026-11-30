import {useState,type ComponentPropsWithoutRef} from 'react';

type Props=Omit<ComponentPropsWithoutRef<'input'>,'type'|'value'|'defaultValue'>&{
 value:number|string;
 allowEmpty?:boolean;
};

/** Keep the user's draft while typing, even when the saved number rejects a partial value. */
export function NumericInput({value,allowEmpty=false,onChange,onBlur,...props}:Props){
 const [draft,setDraft]=useState<string>();
 return <input {...props} data-1p-ignore="true" type="number" value={draft??value}
  onChange={event=>{
   const input=event.currentTarget;
   setDraft(input.value);
   if(!input.validity.badInput&&(input.value!==''||allowEmpty))onChange?.(event);
  }}
  onBlur={event=>{
   onBlur?.(event);
   setDraft(undefined);
  }}/>;
}
