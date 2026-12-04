import { demoEntries } from '../../data/courses/oz-ai-bx-3-ai-web-development/demo-entries';
export function initDemoEntry(day:47|48|49, prepare:(key:string)=>void) {
 const entries=demoEntries[day];
 const select=document.getElementById('demo-entry-select') as HTMLSelectElement;
 const status=document.getElementById('demo-entry-status')!;
 function go(key:string,focus:boolean){
  const entry=entries.find(e=>e[0]===key)||entries[0];
  select.value=entry[0]; prepare(entry[0]);
  status.textContent=day+'일차 공통 시연 · 현재 단계: '+entry[1]+' — '+entry[3];
  const url=new URL(location.href);url.searchParams.set('entry',entry[0]);history.replaceState(null,'',url);
  if(focus){const target=document.getElementById(entry[2]);if(target){
   let parent:HTMLElement|null=target.parentElement;while(parent){if(parent instanceof HTMLDetailsElement)parent.open=true;parent=parent.parentElement;}
   let context=document.getElementById('demo-entry-context');
   if(!context){context=document.createElement('p');context.id='demo-entry-context';context.tabIndex=-1;context.style.cssText='font-size:14px;line-height:1.8;color:#a6ceff;margin:16px 0;';}
   context.textContent=status.textContent;(target.closest('.controls')||target).before(context);context.focus({preventScroll:true});context.scrollIntoView({block:'center'});
  }}
 }
 select.addEventListener('change',()=>go(select.value,true));
 const requested=new URLSearchParams(location.search).get('entry');
 go(requested||entries[0][0],!!requested);
 return (key:string)=>go(key,true);
}
