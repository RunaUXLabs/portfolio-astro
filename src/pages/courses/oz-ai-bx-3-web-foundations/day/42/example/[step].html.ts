import { faviconMarkup } from '../../../../../../lib/favicon';
import data from '../../../../../../data/courses/oz-ai-bx-3-web-foundations/day42-demo.json';
export function getStaticPaths() {
 return [...data.map((item,index)=>({params:{step:String(index+1)},props:{source:item.source}})),{params:{step:'start'},props:{source:'<!doctype html><html lang="ko"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>내 브랜드</title><body><!-- 여기에 제목과 설명을 작성하세요. --></body></html>'}}];
}
export function GET({props}) {return new Response(props.source.includes('<head>') ? props.source.replace('<head>', '<head>' + faviconMarkup) : props.source.replace('<html lang="ko">', '<html lang="ko"><head>' + faviconMarkup).replace('<body>', '</head><body>'),{headers:{'Content-Type':'text/html; charset=utf-8'}});}
