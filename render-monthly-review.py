"""Render actual journal records as paginated PNG study sheets.
Usage: python render-monthly-review.py rows.json YYYY-MM-DD output_dir
Rows: [{num,date (ISO),word,type,meaning,example,hit (optional)}].
Caller must extract actual journal rows; this tool never inserts future lessons.
Requires Pillow. Nunito preferred, DejaVu fallback.
"""
import json, sys
from datetime import date, timedelta
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

source, report_date, out = sys.argv[1:]
today = date.fromisoformat(report_date)
if today.day != 24: raise ValueError("Monthly report date must be 24")
cutoff = today - timedelta(days=1)
rows = json.loads(Path(source).read_text(encoding="utf8"))
if not rows: raise ValueError("No journal records provided")
if any(date.fromisoformat(r["date"])>cutoff for r in rows): raise ValueError("Future or excluded row")
if len(set(r["num"] for r in rows)) != len(rows): raise ValueError("Duplicate row")
rows.sort(key=lambda r:r["num"])
if [r["num"] for r in rows]!=list(range(1,len(rows)+1)): raise ValueError("Non-contiguous journal")
out=Path(out);out.mkdir(parents=True,exist_ok=True)
W=2300; xs=[36,142,520,695,1235,2264]; y0=270; hd=65
ink="#302638"; grid="#B5A5CC"; sage="#507762"
base=Path("/usr/share/fonts/truetype/artifacts/nunito")
def font(sz,b=False):
    p=base/("Nunito_700Bold.ttf" if b else "Nunito_400Regular.ttf")
    return ImageFont.truetype(str(p) if p.exists() else ("DejaVuSans-Bold.ttf" if b else "DejaVuSans.ttf"),sz)
def wrap(d,s,f,maxw):
    lines=[]; line=""
    for word in str(s).split():
        test=(line+" "+word).strip()
        if d.textlength(test,font=f)>maxw and line: lines.append(line);line=word
        else: line=test
        # Do not silently clip a long unbroken item.
        while d.textlength(line,font=f)>maxw:
            k=len(line)
            while k>1 and d.textlength(line[:k],font=f)>maxw:k-=1
            lines.append(line[:k]);line=line[k:]
    if line:lines.append(line)
    return lines or [""]
def fmt(s):return date.fromisoformat(s).strftime("%d/%m/%Y")
pages=[rows[i:i+18] for i in range(0,len(rows),18)]
for page,rs in enumerate(pages,1):
    scratch=ImageDraw.Draw(Image.new("RGB",(W,1)))
    fs=[font(31,True),font(35,True),font(29,True),font(31),font(31)]
    prepared=[]
    for r in rs:
        vals=[str(r["num"]),r["word"],r.get("type","—"),r["meaning"],r["example"]]
        lines=[wrap(scratch,v,f,xs[j+1]-xs[j]-28) for j,(v,f) in enumerate(zip(vals,fs))]
        rh=max(64,42*max(map(len,lines))+20)
        prepared.append((r,lines,rh))
    yb=y0+hd+sum(rh for _,_,rh in prepared); H=yb+155
    im=Image.new("RGB",(W,H),"#FFFCF5");d=ImageDraw.Draw(im)
    for x in range(0,W,36):d.line((x,0,x,H),fill="#F2EEE6")
    for y in range(0,H,36):d.line((0,y,W,y),fill="#F2EEE6")
    def txt(x,y,t,f,fill=ink,anchor="la"):d.text((x,y),str(t),font=f,fill=fill,anchor=anchor)
    def rect(box,fill,outline=None,r=18,w=3):d.rounded_rectangle(box,r,fill=fill,outline=outline,width=w)
    rect((36,27,370,148),"#FFF3DD","#C5A6D8")
    txt(203,43,"TỪ NGÀY BẮT ĐẦU",font(24,True),anchor="mt")
    txt(203,94,fmt(rows[0]["date"]),font(37,True),anchor="mm")
    rect((1930,27,2264,148),"#FFF3DD","#C5A6D8")
    txt(2097,43,"ĐẾN NGÀY",font(24,True),anchor="mt")
    txt(2097,94,fmt(rows[-1]["date"]),font(37,True),anchor="mm")
    txt(1150,30,"Sổ học từ vựng – Báo cáo ôn tập",font(58,True),anchor="mt")
    rect((600,104,1700,112),"#F5D38A",r=4)
    rect((670,126,1630,198),"#F8DCA0",r=23)
    txt(1150,162,f"Tổng số ghi nhận: {len(rows)} từ  •  Test 25/{today.month:02}",font(36,True),anchor="mm")
    txt(1150,223,f"Báo cáo {today.strftime('%d/%m/%Y')}  •  Trang {page}/{len(pages)}  •  Theo sổ học, chưa xác nhận thuộc",font(27,True),sage,"mt")
    rect((xs[0],y0,xs[-1],yb),"#FFFFFF",grid)
    rect((xs[0]+2,y0+2,xs[-1]-2,y0+hd),"#E5DCF4",r=15)
    d.rectangle((xs[0]+2,y0+30,xs[-1]-2,y0+hd),fill="#E5DCF4")
    for j,h in enumerate(["STT","Từ vựng","Loại từ","Nghĩa (tiếng Việt)","Câu ví dụ (tiếng Anh)"]):
        txt((xs[j]+xs[j+1])/2,y0+hd/2,h,font(31,True),anchor="mm")
    y=y0+hd
    for r,lines,rh in prepared:
        d.rectangle((xs[0]+2,y+1,xs[-1]-2,y+rh-1),fill="#FFFEFB" if r["num"]%2 else "#FAF8FD")
        for j,(ls,f) in enumerate(zip(lines,fs)):
            for k,l in enumerate(ls):
                cy=y+rh/2+(k-(len(ls)-1)/2)*42
                if j in (0,2):txt((xs[j]+xs[j+1])/2,cy,l,f,anchor="mm")
                else:
                    x=xs[j]+14
                    if j==4:
                        hit=r.get("hit") or r["word"]
                        at=l.lower().find(hit.lower())
                        if at>=0 and hit:
                            pre=d.textlength(l[:at],font=f);mid=d.textlength(l[at:at+len(hit)],font=f)
                            rect((x+int(pre)-2,cy-19,x+int(pre+mid)+3,cy+21),"#F5C7D8",r=9)
                    txt(x,cy,l,f,anchor="lm")
        y+=rh;d.line((xs[0],y,xs[-1],y),fill=grid,width=2)
    for x in xs[1:-1]:d.line((x,y0,x,yb),fill=grid,width=2)
    d.rounded_rectangle((xs[0],y0,xs[-1],yb),radius=18,outline="#897BA7",width=4)
    rect((36,yb+20,2264,H-20),"#F8F3FD","#C5B5DF")
    txt(62,yb+39,"Ghi chú:",font(29,True))
    txt(220,yb+39,"n = danh từ  •  v = động từ  •  adj = tính từ  •  adv = trạng từ  •  phr. v = cụm động từ  •  idiom = thành ngữ",font(27))
    txt(62,yb+82,"Số từ ghi nhận theo sổ Excel, không đồng nghĩa với đã thuộc. Không có từ mới ngày 24–25.",font(26),sage)
    path=out/f"Daily-English-Review-{today:%Y-%m}-{page:02d}.png"
    im.save(path,optimize=True);print(path)
