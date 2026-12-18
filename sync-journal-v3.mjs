/**
 * Daily English 3.1 journal reconciler.
 * Usage: node sync-journal.mjs input.xlsx vocabulary.json output.xlsx YYYY-MM-DD
 * Requires @oai/artifact-tool. The supplied date is local America/Chicago.
 * No network access or credentials; the caller retrieves input and saves output.
 * Source words are append-only; the historical status and examples are preserved.
 */
import fs from "node:fs/promises";
import { FileBlob, SpreadsheetFile } from "@oai/artifact-tool";

const [input, source, output, asOf] = process.argv.slice(2);
if (!input || !source || !output || !/^\d{4}-\d{2}-\d{2}$/.test(asOf ?? "") || input===output) throw Error("Usage: node sync-journal.mjs input.xlsx vocabulary.json output.xlsx YYYY-MM-DD");
const DAY=86400000, begin=Date.UTC(2026,11,3), end=Date.parse(asOf+"T00:00:00Z");
if (!Number.isFinite(end)||new Date(end).toISOString().slice(0,10)!==asOf||end<begin) throw Error("Invalid local as-of date");
const data=JSON.parse(await fs.readFile(source,"utf8"));
if (!Array.isArray(data)||!data.length||data.length>9994||data.some(x=>!Array.isArray(x)||x.length!==7||x.some(v=>typeof v!=="string"||!v.trim()))) throw Error("Invalid seven-field vocabulary source");
if (new Set(data.map(x=>x[0].trim().toLowerCase())).size!==data.length||data[0][0]!=="Reliable") throw Error("Duplicate or unexpected source");
const dates=[];
const effective=Date.UTC(2026,11,24);
for(let ms=begin;ms<=end;ms+=DAY){
 const d=new Date(ms);
 if(d.getUTCDay()!==0 && !(ms>=effective && [24,25].includes(d.getUTCDate()))) dates.push(ms/DAY+25569);
}
if(dates.length>data.length) throw Error("Source vocabulary exhausted: append before syncing");
const w=await SpreadsheetFile.importXlsx(await FileBlob.load(input));
const history=w.worksheets.getItem("Từ vựng"),bank=w.worksheets.getItem("Kho từ vựng");
const rows=history.getRange("A7:H10000").values, bankRows=bank.getRange("A6:G10000").values;
const filled=x=>x.some(v=>v!==null&&v!==undefined&&v!=="");
const present=v=>v!==null&&v!==undefined&&v!=="";
let addHistory=0, addBank=0, refreshBank=0;
for(let i=0;i<rows.length;i++){
 const existing=rows[i];
 if(filled(existing)){
   if(i>=dates.length||existing[0]!==dates[i]||existing[1]!==i+1||existing[2]!==data[i][0])throw Error("History conflict at row "+(i+7));
   if(existing.slice(0,8).some(v=>!present(v)))throw Error("Incomplete existing history row "+(i+7)+"; review manually");
 }
}
for(let i=0;i<bankRows.length;i++){
 const old=bankRows[i];
 if(filled(old)&&(i>=data.length||old[0]!==i+1||old[1]!==data[i][0]))throw Error("Bank conflicts with append-only source at row "+(i+6));
}
for(let i=0;i<dates.length;i++){
 if(filled(rows[i]))continue;
 const row=i+7,r=data[i], template=i%2===0?15:16;
 // Only use a confirmed existing styled row, never a blank template.
 if(!filled(rows[template-7]))throw Error("Missing journal style template");
 const dest=history.getRange(`A${row}:H${row}`);
 dest.copyFrom(history.getRange(`A${template}:H${template}`),"all");
 dest.values=[[dates[i],i+1,r[0],r[4],r[1],r[2],r[3],"Đã lên lịch - chưa xác nhận hiển thị"]];
 dest.format.rowHeight=48;dest.format.wrapText=true;dest.format.verticalAlignment="center";
 history.getRange(`A${row}`).setNumberFormat("dd/mm/yyyy"); history.getRange(`B${row}`).setNumberFormat("000");
 addHistory++;
}
for(let i=0;i<data.length;i++){
 const row=i+6,r=data[i],old=bankRows[i], vals=[r[0],r[4],r[1],r[2],r[3]];
 if(!filled(old)){
   const dest=bank.getRange(`A${row}:G${row}`);
   dest.copyFrom(bank.getRange(i%2===0?"A6:G6":"A7:G7"),"all");
   dest.values=[[i+1,...vals,"GitHub / bổ sung"]];
   dest.format.rowHeight=48;dest.format.wrapText=true;dest.format.verticalAlignment="center";
   bank.getRange(`A${row}`).setNumberFormat("000");addBank++;
 }else if(vals.some((v,j)=>v!==old[j+1])){
   bank.getRange(`B${row}:F${row}`).values=[vals];refreshBank++;
 }
}
const titles=[
 ["A2","Bắt đầu 03/12/2026 • Ôn Chủ Nhật và ngày 24 • Kiểm tra ngày 25"],
 ["D4","Không thêm từ mới Chủ Nhật, ngày 24–25. Kiểm tra ngày 25."]
];
let refreshPolicy=0;
for(const [cell,value] of titles){
 const range=history.getRange(cell);
 if(range.values[0][0]!==value){range.values=[[value]];refreshPolicy++;}
}
const changed=addHistory+addBank+refreshBank+refreshPolicy>0;
if(addBank+refreshBank>0){
 const [y,m,d]=asOf.split("-");
 bank.getRange("D3").values=[[`${data.length} mục nguồn được đối chiếu ngày ${d}/${m}/${y}`]];
}
w.recalculate();
const historyCount=history.getRange("C4").values[0][0], bankCount=bank.getRange("C3").values[0][0];
if(historyCount!==dates.length||bankCount!==data.length)throw Error("Count mismatch "+JSON.stringify({historyCount,bankCount}));
if(changed){
 w.calculationSettings={...w.calculationSettings,mode:"autoNoTable",iterate:true,iterateCount:100,iterateDelta:0.001};
 const file=await SpreadsheetFile.exportXlsx(w);await file.save(output);
}
console.log(JSON.stringify({changed,addHistory,addBank,refreshBank,refreshPolicy,historyCount,bankCount,asOf,output:changed?output:null}));
