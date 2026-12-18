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
const filled=x=>x.some(v=>v!==null&&v!==undefined&&v!=="");
const present=v=>v!==null&&v!==undefined&&v!=="";
const dateHeader="Ngày hiển thị (lịch)", statusHeader="Tiến độ hiển thị";
const legacy=history.getRange("B6").values[0][0]==="Ngày học";
if(legacy ? bank.getRange("A5").values[0][0]!=="STT" :
 [history.getRange("A6").values[0][0],history.getRange("B6").values[0][0],bank.getRange("A5").values[0][0],bank.getRange("B5").values[0][0]].join("|")!==[dateHeader,statusHeader,dateHeader,statusHeader].join("|"))throw Error("Unknown workbook layout");
const oldHist=history.getRange(legacy?"A7:H10000":"A7:G10000").values;
const oldBank=bank.getRange(legacy?"A6:I10000":"A6:H10000").values;
for(let i=0;i<oldHist.length;i++){
 const r=oldHist[i];if(!filled(r))continue;
 if(i>=dates.length||r[0]!==dates[i]||r[2]!==data[i][0]||(legacy&&r[1]!==i+1)||r.some(v=>!present(v)))throw Error("History conflict at row "+(i+7));
}
for(let i=0;i<oldBank.length;i++){
 const r=oldBank[i];if(!filled(r))continue;
 if(i>=data.length||(legacy?(r[0]!==i+1||r[1]!==data[i][0]||r[7]!==planned[i]):(r[0]!==planned[i]||r[2]!==data[i][0])))throw Error("Bank conflict at row "+(i+6));
}
const rows=oldHist.map(r=>!filled(r)?null:legacy?[r[0],r[7],...r.slice(2,7)]:r);
const bankRows=oldBank.map(r=>!filled(r)?null:legacy?[r[7],r[8],...r.slice(1,7)]:r);
let addHistory=0,addBank=0,refreshBank=0,refreshStatus=0,refreshProgress=0;
function setValue(s,c,v){const r=s.getRange(c);if(r.values[0][0]!==v){r.values=[[v]];refreshProgress++;}}
function setFormula(s,c,v){const r=s.getRange(c);if(r.formulas[0][0]!==v){r.formulas=[[v]];refreshProgress++;}}
const border={preset:"all",style:"thin",color:"#9B8D7C"};
function dateStyle(s,c,font){const r=s.getRange(c);r.format={fill:"#E7DFF6",font:{name:font,size:11,bold:true,color:"#3D2D63"},horizontalAlignment:"center",verticalAlignment:"center",borders:{...border,color:"#A99AC5"}};r.setNumberFormat("dd/mm/yyyy");}
function statusStyle(s,c,font){s.getRange(c).format={fill:"#FFF1CF",font:{name:font,size:11,bold:true,color:"#77510D"},horizontalAlignment:"center",verticalAlignment:"center",wrapText:true,borders:border};}
function header(s,c,font,fill){s.getRange(c).format={fill,font:{name:font,size:11,bold:true,color:"#FFFFFF"},horizontalAlignment:"center",verticalAlignment:"center",wrapText:true,rowHeight:30,borders:border};}
function bodyStyle(s,row,last,font,fill,ink,size,wordColor){
 const r=s.getRange("C"+row+":"+last+row);
 r.format={fill,font:{name:font,size,color:ink},wrapText:true,verticalAlignment:"center",borders:border,rowHeight:48};
 s.getRange("C"+row).format.font={name:font,size,bold:true,color:wordColor};
 dateStyle(s,"A"+row,font);statusStyle(s,"B"+row,font);
}
function rules(s,start){const range=s.getRange("B"+start+":B10000");range.conditionalFormats.clear();
 for(const [label,fill,color] of [["Đã hiển thị","#CBEAD9","#145C3B"],["Chưa đến lịch","#E7EAF0","#495564"],["Đến lịch hiển thị","#FFE2A1","#81520D"]]){
 range.conditionalFormats.addCustom('=$B'+start+'="'+label+'"',{fill,font:{color,bold:true}});
 }}
function style(s,c,font,fill,color,size,bold,align="left",height=30){s.getRange(c).format={fill,font:{name:font,size,bold,color},horizontalAlignment:align,verticalAlignment:"center",wrapText:true,rowHeight:height};}
if(legacy){
 const hv=["A1","A2","A4"].map(c=>history.getRange(c).values[0][0]);
 const bv=["A1","A2","A3","D3","H1","H2","H3"].map(c=>bank.getRange(c).values[0][0]);
 history.getRange("A1:H4").unmerge();bank.getRange("A1:I4").unmerge();
 history.getRange("H7:H10000").conditionalFormats.clear();bank.getRange("I6:I10000").conditionalFormats.clear();
 history.getRange("A1:H6").clear({applyTo:"all"});bank.getRange("A1:I5").clear({applyTo:"all"});
 const lastH=rows.reduce((n,r,i)=>r?i+7:n,6),lastB=bankRows.reduce((n,r,i)=>r?i+6:n,5);
 if(lastH>=7)history.getRange("H7:H"+lastH).clear({applyTo:"all"});
 if(lastB>=6)bank.getRange("I6:I"+lastB).clear({applyTo:"all"});
 for(const c of ["A1:G1","A2:G2","A4:B4","D4:G4"]) history.getRange(c).merge();
 for(const c of ["A1:F1","G1:H1","A2:F2","A3:B3","D3:F3","A4:B4","C4:D4","E4:F4","G4:H4"])bank.getRange(c).merge();
 const hf="Carlito",bf="Calibri";
 style(history,"A1:G1",hf,"#66513E","#FFFFFF",19,true,"left",36);
 style(history,"A2:G2",hf,"#F3E8D8","#66513E",11,false,"left",25);
 style(history,"A3:G3",hf,"#E1EBDD","#365740",11,false,"left",3);
 style(history,"A4:G4",hf,"#E1EBDD","#365740",11,true,"left",36);
 style(history,"C4",hf,"#E1EBDD","#365740",16,true,"center",36);
 style(history,"D4:G4",hf,"#E1EBDD","#365740",11,false,"left",36);
 style(history,"A5:G5",hf,"#E1EBDD","#365740",11,false,"left",3);
 for(let i=0;i<hv.length;i++)history.getRange(["A1","A2","A4"][i]).values=[[hv[i]]];
 history.getRange("A6:G6").values=[[dateHeader,statusHeader,"Từ vựng","IPA","Nghĩa","Câu ví dụ","Bản dịch"]];
 header(history,"A6:G6",hf,"#80694F");header(history,"A6",hf,"#53427B");header(history,"B6",hf,"#205E53");
 for(let i=0;i<7;i++)history.getRange(String.fromCharCode(65+i)+":"+String.fromCharCode(65+i)).format.columnWidth=[22,27,24,23,25,36,36][i];
 style(bank,"A1:F1",bf,"#65513E","#FFFFFF",17,true,"left",36);
 style(bank,"G1:H1",bf,"#624E3A","#FFFFFF",14,true,"center",36);
 style(bank,"A2:F2",bf,"#F2E7D7","#65513E",10,false,"left",25);
 style(bank,"G2:H2",bf,"#F3E9D7","#332C25",10,false,"center",25);
 style(bank,"A3:F3",bf,"#DFE9DC","#315840",10,true,"left",28);
 style(bank,"C3",bf,"#DFE9DC","#315840",15,true,"center",28);
 style(bank,"G3:H3",bf,"#DDE8DA","#2F5942",11,true,"center",28);
 style(bank,"A4:H4",bf,"#F6ECD9","#2F5942",10,true,"center",30);bank.getRange("A4:H4").format.borders=border;
 for(let i=0;i<bv.length;i++)bank.getRange(["A1","A2","A3","D3","G1","G2","G3"][i]).values=[[bv[i]]];
 bank.getRange("A5:H5").values=[[dateHeader,statusHeader,"Từ / Cụm từ","IPA (Mỹ)","Nghĩa","Câu ví dụ","Bản dịch","Nguồn / Chủ đề"]];
 header(bank,"A5:H5",bf,"#806B52");header(bank,"A5",bf,"#53427B");header(bank,"B5",bf,"#205E53");
 for(let i=0;i<8;i++)bank.getRange(String.fromCharCode(65+i)+":"+String.fromCharCode(65+i)).format.columnWidth=[22,27,24,29,28,42,43,26][i];
 rules(history,7);rules(bank,6);
}
for(let i=0;i<dates.length;i++){
 const old=rows[i],r=data[i],row=i+7;
 const status=old?.[1];
 let next;
 if(!old||status==="Chưa có bản ghi"||status==="Đến lịch hiển thị"||String(status).startsWith("Đã lên lịch")||status==="Đến lịch - chưa ghi nhận"||String(status).startsWith("Widget đã tạo"))next="Đến lịch hiển thị";
 else if(String(status).startsWith("Đã hiển thị"))next="Đã hiển thị";
 else throw Error("Unknown existing status: "+status);
 if(shown.has(i))next="Đã hiển thị";
 if(!old||legacy){
  const values=old?[old[0],next,...old.slice(2)]:[dates[i],next,r[0],r[4],r[1],r[2],r[3]];
  history.getRange("A"+row+":G"+row).values=[values];
  if(!old||legacy)bodyStyle(history,row,"G","Carlito",i%2===0?"#FAF5EB":"#FFFFFF","#352C24",11,"#315B46");
  if(!old)addHistory++;
 }else if(next!==status){history.getRange("B"+row).values=[[next]];refreshStatus++;}
}
for(let i=0;i<data.length;i++){
 const old=bankRows[i],r=data[i],row=i+6,vals=[r[0],r[4],r[1],r[2],r[3]];
 if(!old||legacy){
  bank.getRange("A"+row+":H"+row).values=[[planned[i],null,...vals,old?.[7]??"GitHub / bổ sung"]];
  bodyStyle(bank,row,"H","Calibri",i%2===0?"#F5F0E6":"#FFFFFF","#302A24",10,"#315840");
  if(!old)addBank++;else if(vals.some((v,j)=>v!==old[j+2]))refreshBank++;
 }else if(vals.some((v,j)=>v!==old[j+2])){bank.getRange("C"+row+":G"+row).values=[vals];refreshBank++;}
 const hr=i+7;
 setFormula(bank,"B"+row,`=IF(A${row}<=$H$2,IF('Từ vựng'!C${hr}=C${row},'Từ vựng'!B${hr},"Đến lịch hiển thị"),"Chưa đến lịch")`);
}
setValue(bank,"H2",end/DAY+25569);bank.getRange("H2").setNumberFormat("dd/mm/yyyy");
setFormula(bank,"C3","=COUNTA(C6:C10000)");
setFormula(history,"C4","=COUNTA(C7:C10000)");
setFormula(bank,"H3",`=COUNTIF('Từ vựng'!$B$7:$B$10000,"Đã hiển thị")`);
setFormula(bank,"A4",`="Đến lịch: "&'Từ vựng'!$C$4&" / "&$C$3`);
setFormula(bank,"C4",`=IF('Từ vựng'!$C$4=0,"Chưa có bài","Mới nhất: Day "&TEXT('Từ vựng'!$C$4,"000")&" - "&INDEX($C$6:$C$10000,'Từ vựng'!$C$4))`);
setFormula(bank,"E4",`=IF('Từ vựng'!$C$4>=$C$3,"Cần bổ sung kho","Kế tiếp: "&INDEX($C$6:$C$10000,'Từ vựng'!$C$4+1)&" ("&TEXT(INDEX($A$6:$A$10000,'Từ vựng'!$C$4+1),"dd/mm/yyyy")&")")`);
setFormula(bank,"G4",`="Chưa đến lịch: "&($C$3-'Từ vựng'!$C$4)`);
setFormula(history,"D4",`=IF(C4=0,"Chưa có bài","Day "&TEXT(C4,"000")&" - "&INDEX(C7:C10000,C4))&" | Đã hiển thị: "&'Kho từ vựng'!H3&" | Chờ xác nhận: "&(C4-'Kho từ vựng'!H3)&" | "&'Kho từ vựng'!E4`);
if(addBank+refreshBank>0){const [y,m,d]=asOf.split("-");setValue(bank,"D3",`${data.length} mục nguồn được đối chiếu ngày ${d}/${m}/${y}`);}
w.recalculate();
const historyCount=history.getRange("C4").values[0][0],bankCount=bank.getRange("C3").values[0][0],confirmed=bank.getRange("H3").values[0][0];
const historyStatus=history.getRange("B7:B"+(dates.length+6)).values.flat(),bankStatus=bank.getRange("B6:B"+(data.length+5)).values.flat();
if(historyCount!==dates.length||bankCount!==data.length||confirmed!==historyStatus.filter(s=>s==="Đã hiển thị").length||bankStatus.some((s,i)=>s!==(i<dates.length?historyStatus[i]:"Chưa đến lịch")))throw Error("Summary or status mismatch "+JSON.stringify({historyCount,bankCount,confirmed}));
const changed=legacy||addHistory+addBank+refreshBank+refreshProgress+refreshStatus>0;
if(process.env.DAILY_ENGLISH_RENDER_DIR){
 const dir=process.env.DAILY_ENGLISH_RENDER_DIR;await fs.mkdir(dir,{recursive:true});
 for(const [s,range,name] of [[history,"A1:G21","journal"],[bank,"A1:H22","bank"],[bank,"A1:C24","status"]]){
  const b=await w.render({sheetName:s.name,range,scale:1});await fs.writeFile(dir+"/"+name+".png",new Uint8Array(await b.arrayBuffer()));
 }
}
if(changed){
 w.calculationSettings={...w.calculationSettings,mode:"autoNoTable",iterate:true,iterateCount:100,iterateDelta:0.001};
 const file=await SpreadsheetFile.exportXlsx(w);await file.save(output);
}
console.log(JSON.stringify({changed,legacy,addHistory,addBank,refreshBank,refreshProgress,refreshStatus,displayEvidence:shown.size,historyCount,bankCount,confirmed,asOf,output:changed?output:null}));
