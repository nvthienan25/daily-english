/**
 * Daily English 3.2 journal reconciler with private widget display evidence and user confirmations.
 * Usage: node sync-journal.mjs input.xlsx vocabulary.json output.xlsx YYYY-MM-DD [display-history.json]
 * Requires @oai/artifact-tool. The supplied date is local America/Chicago.
 * No network access or credentials; the caller retrieves input and saves output.
 * Source words are append-only; the historical status and examples are preserved.
 */
import fs from "node:fs/promises";
import { FileBlob, SpreadsheetFile } from "@oai/artifact-tool";

const [input, source, output, asOf, evidencePath] = process.argv.slice(2);
if (!input || !source || !output || !/^\d{4}-\d{2}-\d{2}$/.test(asOf ?? "") || input===output) throw Error("Usage: node sync-journal.mjs input.xlsx vocabulary.json output.xlsx YYYY-MM-DD [display-history.json]");
const DAY=86400000, begin=Date.UTC(2026,11,3), end=Date.parse(asOf+"T00:00:00Z");
if (!Number.isFinite(end)||new Date(end).toISOString().slice(0,10)!==asOf||end<begin) throw Error("Invalid local as-of date");
const data=JSON.parse(await fs.readFile(source,"utf8"));
if (!Array.isArray(data)||!data.length||data.length>9994||data.some(x=>!Array.isArray(x)||x.length!==7||x.some(v=>typeof v!=="string"||!v.trim()))) throw Error("Invalid seven-field vocabulary source");
if (new Set(data.map(x=>x[0].trim().toLowerCase())).size!==data.length||data[0][0]!=="Reliable") throw Error("Duplicate or unexpected source");
const dates=[],planned=[];
const effective=Date.UTC(2026,11,24);
for(let ms=begin;ms<=end||planned.length<data.length;ms+=DAY){
 const d=new Date(ms);
 if(d.getUTCDay()!==0 && !(ms>=effective && [24,25].includes(d.getUTCDate()))) {
  if(ms<=end)dates.push(ms/DAY+25569);
  if(planned.length<data.length)planned.push(ms/DAY+25569);
 }
}
if(dates.length>data.length) throw Error("Source vocabulary exhausted: append before syncing");
const shown=new Set();
if(evidencePath){
 const doc=JSON.parse(await fs.readFile(evidencePath,"utf8"));
 if(doc?.schema!==1||!doc.records||typeof doc.records!=="object"||Array.isArray(doc.records))throw Error("Invalid history schema");
 for(const [day,r] of Object.entries(doc.records)){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||!r||!Number.isInteger(r.day)||r.day<1||typeof r.word!=="string"||!["widget-generated","user-confirmed"].includes(r.event))throw Error("Invalid display record");
  const ms=Date.parse(day+"T00:00:00Z");
  if(!Number.isFinite(ms)||new Date(ms).toISOString().slice(0,10)!==day)throw Error("Invalid display date");
  const i=r.day-1;
  if(planned[i]!==ms/DAY+25569||data[i]?.[0]!==r.word)throw Error("Display evidence conflicts with schedule: "+day);
  if(ms<=end)shown.add(i);
 }
}
const w=await SpreadsheetFile.importXlsx(await FileBlob.load(input));
const history=w.worksheets.getItem("Từ vựng"),bank=w.worksheets.getItem("Kho từ vựng");
const rows=history.getRange("A7:H10000").values, bankRows=bank.getRange("A6:G10000").values;
const filled=x=>x.some(v=>v!==null&&v!==undefined&&v!=="");
const present=v=>v!==null&&v!==undefined&&v!=="";
let addHistory=0, addBank=0, refreshBank=0, refreshStatus=0;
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
 if(filled(rows[i])){
   const old=String(rows[i][7]);
   let status;
   if(old.startsWith("Đã hiển thị")||shown.has(i))status="Đã hiển thị";
   else if(old==="Chưa có bản ghi"||old==="Đến lịch hiển thị"||old.startsWith("Đã lên lịch")||old==="Đến lịch - chưa ghi nhận"||old.startsWith("Widget đã tạo"))status="Đến lịch hiển thị";
   else throw Error("Review unknown existing display status: "+old);
   if(status!==old){history.getRange(`H${i+7}`).values=[[status]];refreshStatus++;}
   continue;
 }
 const row=i+7,r=data[i], template=i%2===0?15:16;
 // Only use a confirmed existing styled row, never a blank template.
 if(!filled(rows[template-7]))throw Error("Missing journal style template");
 const dest=history.getRange(`A${row}:H${row}`);
 dest.copyFrom(history.getRange(`A${template}:H${template}`),"all");
 dest.values=[[dates[i],i+1,r[0],r[4],r[1],r[2],r[3],shown.has(i)?"Đã hiển thị":"Đến lịch hiển thị"]];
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
 ["A6","Ngày theo lịch"],["H6","Tiến độ hiển thị"]
];
let refreshPolicy=0;
for(const [cell,value] of titles){
 const range=history.getRange(cell);
 if(range.values[0][0]!==value){range.values=[[value]];refreshPolicy++;}
}
// The existing journal owns the evidence. The bank adds the full planned schedule,
// and its formulas link to the journal; a date alone never establishes actual display.
const progressHeader=bank.getRange("H5").values[0][0];
const migrateStyle=bank.getRange("I5").values[0][0]!=="Tiến độ hiển thị";
let refreshProgress=0;
function setValue(sheet,cell,v){
 const r=sheet.getRange(cell);
 if(r.values[0][0]!==v){r.values=[[v]];refreshProgress++;}
}
function setFormula(sheet,cell,v){
 const r=sheet.getRange(cell);
 if(r.formulas[0][0]!==v){r.formulas=[[v]];refreshProgress++;}
}
const brown="#624E3A", cream="#F3E9D7", sage="#DDE8DA", green="#2F5942", grid="#9B8D7C";
const body="#332C25";
const border={preset:"all",style:"thin",color:grid};
if(progressHeader!=="Ngày dự kiến"){
  bank.getRange("H1:I1").merge();
  bank.getRange("H1:I1").format={fill:brown,font:{name:"Calibri",bold:true,color:"#FFFFFF",size:14},verticalAlignment:"center",horizontalAlignment:"center"};
  bank.getRange("H1").values=[["LỊCH HIỂN THỊ"]];
  bank.getRange("H2:I2").format={fill:cream,font:{name:"Calibri",size:10,color:body},verticalAlignment:"center",horizontalAlignment:"center"};
  bank.getRange("H2").values=[["Đối chiếu đến"]];
  bank.getRange("I2").setNumberFormat("dd/mm/yyyy");
  bank.getRange("H3:I3").format={fill:sage,font:{name:"Calibri",size:11,bold:true,color:green},verticalAlignment:"center",horizontalAlignment:"center"};
  bank.getRange("H3").values=[["Đã xác nhận hiển thị"]];
  bank.getRange("H5:I5").format={fill:"#806C51",font:{name:"Calibri",size:10,bold:true,color:"#FFFFFF"},verticalAlignment:"center",horizontalAlignment:"center",wrapText:true,borders:border};
  bank.getRange("H5:I5").values=[["Ngày dự kiến","Trạng thái hiển thị"]];
  bank.getRange("H:H").format.columnWidth=22;
  bank.getRange("I:I").format.columnWidth=36;
  for(const address of ["A4:B4","C4:D4","E4:G4","H4:I4"])bank.getRange(address).merge();
  bank.getRange("A4:I4").format={fill:"#F6ECD9",font:{name:"Calibri",bold:true,size:10,color:green},horizontalAlignment:"center",verticalAlignment:"center",wrapText:true,borders:border,rowHeight:30};
  refreshProgress++;
}
const purple="#53427B", dateFill="#E7DFF6", dateInk="#3D2D63", teal="#205E53";
function dateStyle(sheet,cell,font){
 const r=sheet.getRange(cell);
 r.format.fill=dateFill;r.format.font={name:font,size:11,bold:true,color:dateInk};
 r.format.horizontalAlignment="center";r.format.verticalAlignment="center";r.setNumberFormat("dd/mm/yyyy");
 r.format.borders={preset:"all",style:"thin",color:"#A99AC5"};
}
function statusStyle(sheet,cell,font){
 const r=sheet.getRange(cell);
 r.format.fill="#FFF1CF";r.format.font={name:font,size:11,bold:true,color:"#77510D"};
 r.format.horizontalAlignment="center";r.format.verticalAlignment="center";r.format.wrapText=true;
 r.format.borders={preset:"all",style:"thin",color:"#9B8D7C"};
}
function headerStyle(sheet,cell,font,fill){
 const r=sheet.getRange(cell);
 r.format.fill=fill;r.format.font={name:font,size:11,bold:true,color:"#FFFFFF"};
 r.format.horizontalAlignment="center";r.format.verticalAlignment="center";r.format.wrapText=true;
}
if(migrateStyle){
 setValue(bank,"I5","Tiến độ hiển thị");
 setValue(bank,"H3","Đã hiển thị");
 headerStyle(bank,"H5","Calibri",purple);headerStyle(bank,"I5","Calibri",teal);
 headerStyle(history,"A6","Carlito",purple);headerStyle(history,"H6","Carlito",teal);
 const setupRules=(range,first)=>{
   range.conditionalFormats.clear();
   range.conditionalFormats.addCustom(`=${first}="Đã hiển thị"`,{fill:"#CBEAD9",font:{color:"#145C3B",bold:true}});
   range.conditionalFormats.addCustom(`=${first}="Chưa đến lịch"`,{fill:"#E7EAF0",font:{color:"#495564",bold:true}});
   range.conditionalFormats.addCustom(`=${first}="Đến lịch hiển thị"`,{fill:"#FFE2A1",font:{color:"#81520D",bold:true}});
 };
 setupRules(bank.getRange("I6:I10000"),"$I6");setupRules(history.getRange("H7:H10000"),"$H7");
 bank.getRange("H:H").format.columnWidth=20;bank.getRange("I:I").format.columnWidth=27;
 history.getRange("A:A").format.columnWidth=17;history.getRange("H:H").format.columnWidth=27;
 for(let i=0;i<dates.length;i++){dateStyle(history,`A${i+7}`,"Carlito");statusStyle(history,`H${i+7}`,"Carlito");}
 refreshProgress++;
}else if(addHistory){
 for(let i=0;i<dates.length;i++){if(!filled(rows[i])){dateStyle(history,`A${i+7}`,"Carlito");statusStyle(history,`H${i+7}`,"Carlito");}}
}
setValue(bank,"I2",end/DAY+25569);
setFormula(bank,"I3",`=COUNTIF('Từ vựng'!$H$7:$H$10000,"Đã hiển thị")`);
setFormula(bank,"A4",`="Đến lịch: "&'Từ vựng'!$C$4&" / "&$C$3`);
setFormula(bank,"C4",`=IF('Từ vựng'!$C$4=0,"Chưa có bài","Mới nhất: Day "&TEXT('Từ vựng'!$C$4,"000")&" - "&INDEX($B$6:$B$10000,'Từ vựng'!$C$4))`);
setFormula(bank,"E4",`=IF('Từ vựng'!$C$4>=$C$3,"Cần bổ sung kho","Kế tiếp: "&INDEX($B$6:$B$10000,'Từ vựng'!$C$4+1)&" ("&TEXT(INDEX($H$6:$H$10000,'Từ vựng'!$C$4+1),"dd/mm/yyyy")&")")`);
setFormula(bank,"H4",`="Chưa đến lịch: "&($C$3-'Từ vựng'!$C$4)`);
setFormula(history,"D4",`=IF(C4=0,"Chưa có bài","Day "&TEXT(C4,"000")&" - "&INDEX(C7:C10000,C4))&" | Đã hiển thị: "&'Kho từ vựng'!I3&" | Chờ xác nhận: "&(C4-'Kho từ vựng'!I3)&" | "&'Kho từ vựng'!E4`);
history.getRange("D4").format.wrapText=true;
history.getRange("A4:H4").format.rowHeight=36;
// Extend the original bank with real Excel dates and live status formulas.
const plannedRange=bank.getRange(`H6:H${data.length+5}`);
const statusRange=bank.getRange(`I6:I${data.length+5}`);
const oldDates=plannedRange.values, oldStatus=statusRange.formulas;
const newDates=planned.map(d=>[d]);
const newStatus=planned.map((_,i)=>{
 const row=i+6, hr=i+7;
 return [`=IF(A${row}<='Từ vựng'!$C$4,'Từ vựng'!H${hr},IF(H${row}<=$I$2 ,"Đến lịch hiển thị","Chưa đến lịch"))`];
});
const changedDates=newDates.some((r,i)=>r[0]!==oldDates[i][0]);
const changedStatus=newStatus.some((r,i)=>r[0]!==oldStatus[i][0]);
if(changedDates||changedStatus||migrateStyle){
 for(let i=0;i<planned.length;i++){
   if(!migrateStyle&&oldDates[i][0]===newDates[i][0]&&oldStatus[i][0]===newStatus[i][0])continue;
   const r=i+6;
   dateStyle(bank,`H${r}`,"Calibri");statusStyle(bank,`I${r}`,"Calibri");
 }
 if(changedDates)plannedRange.values=newDates;
 if(changedStatus)statusRange.formulas=newStatus;
 refreshProgress++;
}
const changed=addHistory+addBank+refreshBank+refreshPolicy+refreshProgress+refreshStatus>0;
if(addBank+refreshBank>0){
 const [y,m,d]=asOf.split("-");
 bank.getRange("D3").values=[[`${data.length} mục nguồn được đối chiếu ngày ${d}/${m}/${y}`]];
}
w.recalculate();
const historyCount=history.getRange("C4").values[0][0], bankCount=bank.getRange("C3").values[0][0];
const latestStatus=bank.getRange(`I${dates.length+5}`).values[0][0];
const nextStatus=dates.length<data.length?bank.getRange(`I${dates.length+6}`).values[0][0]:null;
if(dates.length>0&&latestStatus!==history.getRange(`H${dates.length+6}`).values[0][0])throw Error("Status link mismatch");
if(nextStatus!==null&&nextStatus!=="Chưa đến lịch")throw Error("Next item status mismatch");
if(historyCount!==dates.length||bankCount!==data.length)throw Error("Count mismatch "+JSON.stringify({historyCount,bankCount}));
if(process.env.DAILY_ENGLISH_RENDER_DIR){
 const dir=process.env.DAILY_ENGLISH_RENDER_DIR;await fs.mkdir(dir,{recursive:true});
 for(const [sheet,range,name] of [[history,"A1:H12","journal"],[bank,"A1:I22","bank"],[bank,"H1:I24","status"]]){
  const b=await w.render({sheetName:sheet.name,range,scale:1});
  await fs.writeFile(dir+"/"+name+".png",new Uint8Array(await b.arrayBuffer()));
 }
}
if(changed){
 w.calculationSettings={...w.calculationSettings,mode:"autoNoTable",iterate:true,iterateCount:100,iterateDelta:0.001};
 const file=await SpreadsheetFile.exportXlsx(w);await file.save(output);
}
console.log(JSON.stringify({changed,addHistory,addBank,refreshBank,refreshPolicy,refreshProgress,refreshStatus,displayEvidence:shown.size,historyCount,bankCount,asOf,output:changed?output:null}));
