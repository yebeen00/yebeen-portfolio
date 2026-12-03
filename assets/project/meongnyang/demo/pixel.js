// 모눈 도안 방식의 강아지와 집. 한 칸이 한 글자
(function(){
const PAL={4:'#f08a32',5:'#d4701f',6:'#5bb35f',1:'#2f7d55',2:'#cfe2f0',3:'#266a48',F:'#d9a673',D:'#a56f42',L:'#efd2a6',K:'#2b211e',G:'#2f9a5b',W:'#f7f2e6',O:'#ee9a33',B:'#3a76c2',R:'#d5456c',P:'#ea8f8f',E:'#b98452',C:'#bdd3b4',N:'#a3bd99',H:'#54392d',Z:'#a5784c',Q:'#e9b3a8',S:'#6f9fc4',U:'#c9655a',V:'#f2c14e'};
const ROOF={blue:'#6f9fc4',red:'#c9655a',green:'#78a35c'};
const W=46,H=38,FLOOR=36;

const PO=['DDDDDDFFFFFKFFLLLLKK','DDDDDDDFFFFFFLLLLLKK','DDDDDDDFFFFFFLLLLLL.','DDDDDDDFFFFFFLLLKKK.','DDDDDDDFFFFFFLKKPP..','.DDDDDDFFFFFFLLLP...','.DDDDDFFFFFFFLLL....','..DDDFFFFFFFF.......','......FFFFFFF.......'];
const E20='....................';
const HEADS={
poodle:['......TTTTT.........','....TTTTTTTTT.......','...TTTTTTTTTTT......','..FTTFFTTTTFTTF.....','..FFFFFFFFFFFFF.....','.DDDDFFFFFFFFFFF....','DDDDDDFFFFFFFFFF....','DDDDDDFFFFFKFFFF....',...PO],
maltese:[E20,'......TTTTTT........','....TTTTTTTTTT......','...FTTTTTTTTTFF.....','..FFFFFTTFFFFFF.....','.DDDDFFFFFFFFFFF....','DDDDDDFFFFFFFFFF....','DDDDDDFFFFFKFFFF....','DDDDDDFFFFFKFFLLKK..','DDDDDDDFFFFFFLLLKK..','DDDDDDDFFFFFLLLLLL..','DDDDDDDFFFFFLLLKK...','DDDDDDDFFFFFLLKPP...','DDDDDDDFFFFFLLLL....','DDDDDDDFFFFLLLLL....','.DDDDDFFFFFFFLL.....','..DDD.FFFFFFF.......'],
spitz:['.....DD.....DD......','.....DDD...DDD......','....DDIDD.DDIDD.....','....DDIDDFDDIDD.....','...FFFFFFFFFFFFF....','..FFFFFFFFFFFFFFF...','.FFFFFFFFFFFFFFFF...','.FFFFFFFFFFKFFFFF...','FFFFFFFFFFFKFFLLLKK.','FFFFFFFFFFFFFLLLLKK.','FFFFFFFFFFFFFLLLLL..','FFFFFFFFFFFFFLLKKK..','.FFFFFFFFFFFFLKPP...','.FFFFFFFFFFFLLLLP...','..FFFFFFFFFLLLLL....','...FFFFFFFFLLLL.....','.....FFFFFFFFL......'],
shiba:['.....D......D.......','.....DD....DD.......','....DDID..DDID......','....DIIDDDDIID......','....FFFFFFFFFFF.....','...FFFFFFFFFFFFF....','...FFFFFFFFFFFFF....','...FFFFFFFFKFFFF....','...FFFFFFFFKFFLLLLKK','...FFFFFFFFFLLLLLLKK','....FFFFFFFLLLLLLLL.','....FFFFFFFLLLLLKKK.','....FFFFFFFLLLKKPP..','.....FFFFFFLLLLLP...','.....FFFFFFFLLLL....','......FFFFFFFLL.....','......FFFFFFF.......'],
retriever:[E20,E20,E20,'......FFFFFFF.......','....FFFFFFFFFFF.....','..DDDDFFFFFFFFFF....','.DDDDDFFFFFFFFFF....','.DDDDDFFFFFKFFFF....',...PO.map((r,i)=>i>5?r.replace(/D/g,i>6?'.':'D'):r.replace(/^D/,'.'))],
cat:[E20,'....D........D......','....DD......DD......','....DID....DID......','....DIDDDDDDID......','...FFFFFFFFFFFF.....','..FFFFFFFFFFFFFF....','..FFFFFFFFFKFFFF....','..FFFFFFFFFKFFFFL...','..FFFFFFFFFFFFLLJJ..','..FFFFFFFFFFFLLLLL..','..FFFFFFFFFFFLLKK...','...FFFFFFFFFFLLLL...','...FFFFFFFFFFFLL....','....FFFFFFFFFF......','......FFFFFFFF......','......FFFFFFF.......']};
HEADS.dachshund=HEADS.retriever;HEADS.poodle=[...HEADS.poodle.slice(0,8),...HEADS.maltese.slice(8)];
// 옆얼굴도 D처럼 다문 입으로
for(const k in HEADS)HEADS[k]=HEADS[k].map(r=>r.replace(/P+\.*$/,m=>'L'.repeat(Math.max(0,m.replace(/\./g,'').length-1))+'.'.repeat(m.length-Math.max(0,m.replace(/\./g,'').length-1))));

// 귀와 얼굴을 틈 없이 하나의 둥근 덩어리로 이음
const EAR=['.DDDFF','DDDDDF','DDDDDF','DDDDDF','DDDDDD','DDDDDD','DDDDDD','.DDDDD','..DDDD','....DD','.....F','.....F'];
for(const k of['poodle','maltese','retriever','dachshund'])HEADS[k]=HEADS[k].map((r,y)=>{if(y<5)return r;const tail=[...r.slice(6)];if(tail[0]==='D'||tail[0]==='.')tail[0]='F';return EAR[y-5]+tail.join('')});
const TAILS={fluff:['......T..T..','....T.TT.TT.','...TTTTTTTTT','.T.TTTTTFTTT','..TTFTTTTTTT','TTTTTTTFTTTT','.TTFTTTTTTFT','TTTTTTFTTTTT','.TTTFTTTTFFF','T.TTTTTFTFFF','..T.TTFTFFFF','....T.TFFFFF'],pom:['..TTT..','.TTTTT.','TTTTTTT','TTTTTTT','TTTTTTT','.TTTTT.','...TFF.','...FFFF'],curl:['..FFFF.','.FFFFFF','.FF..FF','.FFFFFF','..FFFF.','...FFF.','...FFFF','....FFF'],long:['FF.....','FF.....','.FF....','.FFF...','..FFF..','...FFFF','....FFF','....FFF'],plume:['.TTTT..','TTTTTT.','TTTTTT.','TTTTTTT','.TTTTTT','..TTFFF','...FFFF','....FFF']};
const TPL={poodle:{n:'푸들',tail:'fluff',curly:1,b:[17,29,8,32],drop:1},maltese:{n:'말티즈·시츄',tail:'plume',b:[18,30,9,32],drop:1},spitz:{n:'포메·스피츠',tail:'plume',b:[17,30,8,33]},shiba:{n:'시바·진돗개',tail:'curl',b:[18,28,9,32]},retriever:{n:'리트리버·비글',tail:'long',b:[18,28,8,32],drop:1},dachshund:{n:'닥스훈트',tail:'long',b:[21,30,4,32],drop:1},cat:{n:'고양이',tail:'long',b:[19,28,10,32]}};
const DEFAULT={tpl:'poodle',name:'우리집',pattern:'none',outfit:'flower',c:{F:'#e5bd8d',Y:'#e5bd8d',D:'#e5bd8d',L:'#e5bd8d',T:'#e5bd8d',M:'#8a5a38',G:'#4bb35f',O:'#e6a23c'}};
let SP=DEFAULT;
const shade=(h,k)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(h.substr(i,2),16)*k))).toString(16).padStart(2,'0')).join('');
const pal=()=>({...PAL,...SP.c,E:SP.c.Y,m:SP.c.M,I:'#e3a59b',J:'#dd8f88',w:light(SP.c.F),K:lum(SP.c.F)<60?'#0e0b0a':PAL.K,e:'#f5efe2'});
const light=h=>'#'+[1,3,5].map(i=>{const v=parseInt(h.substr(i,2),16);return Math.round(v+(255-v)*.38).toString(16).padStart(2,'0')}).join('');
const lum=h=>{const v=[1,3,5].map(i=>parseInt(h.substr(i,2),16));return v[0]*.3+v[1]*.59+v[2]*.11};
// 무늬: 털(F) 칸을 무늬색(M)이나 밝은색(L)으로 바꿈
function mark(x,y,c,part){const r=mark0(x,y,c,part);return r==='F'&&/body|leg/.test(part)?'Y':r}
function mark0(x,y,c,part){if(c!=='F'&&c!=='E'&&c!=='T')return c;const p=SP.pattern;if(part==='fhead')return p==='patch'&&Math.hypot(x-8,y-7)<4.7||p==='saddle'&&y<6||p==='tabby'&&(y<7&&[9,12,13,16].includes(x)||(y===11||y===13)&&(x<5||x>20))?'M':c;if(part==='fbody')return p==='patch'&&Math.hypot(x-25,y-27)<4?'M':p==='socks'&&Math.abs(x-20.5)<3?'L':p==='tabby'&&y%4===0&&Math.abs(x-20.5)>3?'M':p==='saddle'&&Math.abs(x-20.5)>5?'M':c;const[y0,y1]=TPL[SP.tpl].b,far=c==='E';
 if(p==='tabby'&&(part==='body'?(x%5<2&&y<y0+7&&y>=y0):part==='head'?(y<7&&y>3&&x%3===0&&x>4):part==='tail'?y%3===0:y%4===0))return far?'m':'M';
 if(p==='patch'&&(part==='body'?(Math.hypot(x-12,(y-y0-3)*1.1)<5||Math.hypot(x-25,(y-y0-9)*1.2)<4.5):part==='head'?(Math.hypot(x-10,y-6)<4.6):part==='tail'?y<4:false))return far?'m':'M';
 if(p==='saddle'&&(part==='body'?y<y0+6&&x<28:part==='head'?y<6||x<6:part==='tail'))return far?'m':'M';
 if(p==='socks'&&(part==='leg'?y>FLOOR-5:part==='body'?(y>y1-3||x>29):part==='tail'?y<2:false))return'L';
 return c}
const grid=(w,h)=>Array.from({length:h},()=>Array(w).fill('.'));
const put=(g,x,y,c)=>{if(y>=0&&y<g.length&&x>=0&&x<g[0].length&&c!=='.')g[y][x]=c};
const stamp=(g,rows,x,y)=>rows.forEach((r,j)=>[...r].forEach((c,i)=>put(g,x+i,y+j,c)));

function headRows(o){const t=TPL[SP.tpl],r=HEADS[SP.tpl].map((l,y)=>[...l].map((c,x)=>mark(x,y,c,'head')));const ey=lum(SP.c[r[7][10]]||SP.c.F)<60||SP.pattern==='patch'&&lum(SP.c.M)<60;
 if(o.shut){const under=r[7][10];r[7][11]=under;for(const x of[10,11,12])r[8][x]=ey?'e':'K'}else if(ey){r[7][11]='K';r[8][11]='K';r[7][12]='e'}
 if(o.closed)for(const y of[12,13])for(let x=0;x<20;x++)if(r[y][x]==='P')r[y][x]=y===12?'L':'.';
 if(o.ear&&t.drop){const e=[];for(let y=5;y<16;y++)for(let x=0;x<7;x++)if(r[y][x]==='D'){e.push([x,y-1]);r[y][x]=x>4?'F':'.'}for(const[x,y]of e)r[y][x]='D'}
 return r.map(a=>a.join(''))}
function body(g,f){const[y0,y1,x0,x1]=TPL[SP.tpl].b;for(let y=y0;y<=y1;y++){const a=y===y0?x0+3:y===y0+1||y===y1-1?x0+1:y===y1?x0+2:x0,b=y===y0?x1-2:y===y1?x1-3:y===y0+1||y===y1-1?x1-1:x1;for(let x=a;x<=b;x++)f(x,y,mark(x,y,'F','body'))}
 const k=SP.outfit;if(k==='none'||k==='collar'||k==='scarf')return;
 for(let y=y0;y<y1;y++)for(let x=16;x<=28;x++)if(!(y===y1-1&&(x<18||x>26)))f(x,y,k==='stripe'&&(x-16)%4>1?'W':'G');
 if(k==='dot')for(const[x,y]of[[18,2],[22,5],[26,2],[18,8],[26,8]])if(y0+y+1<y1)for(const[i,j]of[[0,0],[1,0],[0,1],[1,1]])f(x+i,y0+y+j,'W');
 if(k==='flower'){for(const[x,y]of[[18,2],[22,7],[18,9]]){if(y0+y+2>y1)continue;f(x,y0+y,'W');f(x-1,y0+y+1,'W');f(x+1,y0+y+1,'W');f(x,y0+y+2,'W');f(x,y0+y+1,'V')}
 for(let y=y0;y<y1;y++){const x=23+Math.floor((y-y0)/3);f(x,y,'O');f(x+1,y,'O')}for(const[x,y]of[[25,5],[26,5],[25,6],[26,6]])f(x,y0+y,'B');for(const[x,y]of[[21,3],[22,3],[21,4],[22,4]])f(x,y0+y,'R')}}
function leg(g,x,w,dx,lift,c){const y1=TPL[SP.tpl].b[1]-1;for(let y=y1;y<FLOOR-lift;y++){const o=Math.round(dx*(y-y1)/7),foot=y>=FLOOR-lift-2?1:0;for(let i=0;i<w+foot;i++)put(g,x+o+i,y,mark(x,y+lift,c,'leg'))}}
function frame(o){const g=grid(W,H),[y0,y1,x0]=TPL[SP.tpl].b,walk=o.walk!=null,s=walk?[[3,-3],[0,0],[-3,3],[0,0]][o.walk]:[0,0],l1=walk&&o.walk===1?2:0,l2=walk&&o.walk===3?2:0,bob=walk&&o.walk%2?-1:o.breath?1:0;
 const drop=y0-17,hx=20,hy=2+drop+(o.sit?0:bob)+(o.nod||0),TL=TAILS[TPL[SP.tpl].tail],tx=x0+2-TL[0].length+(TL[0].length>9?2:0)+(o.wag||0),ty=19-TL.length,tail=(x,y)=>TAILS[TPL[SP.tpl].tail].forEach((r,j)=>[...r].forEach((c,i)=>put(g,x+i,y+j,mark(i,j,c,'tail'))));
 const bd=bob<0?bob:0;
 if(o.sit){leg(g,25,3,0,0,'E');const n=Math.min(6,FLOOR-y1);const sh=x=>Math.round(Math.max(0,30-x)/22*n);tail(tx,ty+drop+sh(x0)-1);body(g,(x,y,c)=>{const yy=y+sh(x);if(yy<FLOOR)put(g,x,yy,c)});
  for(let y=29;y<FLOOR;y++)for(let x=x0+1;x<=x0+9;x++)if(!(y===29&&(x<x0+3||x>x0+7)))put(g,x,y,mark(x,y0+9,'F','leg'));for(let y=34;y<FLOOR;y++)for(let x=x0+4;x<=x0+13;x++)put(g,x,y,mark(x,y,'F','leg'));for(let x=x0+5;x<=x0+9;x++)put(g,x,33,'E');leg(g,28,4,0,0,'F')}
 else{const h=o.hang||0;leg(g,x0+8,3,-s[0]-h,l2,'E');leg(g,23,3,s[0]+h,l1,'E');tail(tx,ty+drop+bob);body(g,(x,y,c)=>put(g,x,y+bd,c));leg(g,x0+1,4,s[0]-h,l1,'F');leg(g,28,4,-s[0]+h,l2,'F')}
 if(SP.outfit!=='none'){for(let x=26;x<33;x++){put(g,x,hy+17,SP.outfit==='scarf'?'G':'O');if(SP.outfit==='scarf'){put(g,x,hy+18,'G');if(x<31)put(g,x,hy+19,x%2?'W':'G')}}if(SP.outfit!=='scarf'){put(g,31,hy+18,'V');put(g,32,hy+18,'V')}else for(let x=27;x<30;x++)put(g,x,hy+20,'G')}
 stamp(g,headRows(o),hx,hy+(o.eat?7+(o.nod||0):0));return g}

// 정면: 왼쪽 절반(13칸)을 좌우로 뒤집어 26칸
const FR={poodle:['........TTTTT','......TTTTTTT','.....TTTTTTTT','....FTTTTTTTT','...FFFTTFFTTT','..DDFFFFFFFFF','.DDDFFFFFFFFF','DDDDFFFFFFFFF','DDDDFFFKKFFFF','DDDDFFFKKFFLL','DDDDFFFFFLLKK','DDDDFFFFLLLLK','DDDDFFFFLKLLK','.DDDFFFFLLKKK','.DDD.FFFLLLPP','..D..FFFFLLLP','......FFFFFFF'],
spitz:['..DD.........','..DDD........','..DIDD.......','..DIIDDFFFFFF','..DDFFFFFFFFF','.FFFFFFFFFFFF','FFFFFFFFFFFFF','FFFFFFFFFFFFF','FFFFFFFKKFFFF','FFFFFFFKKFFLL','FFFFFFFFFLLKK','FFFFFFLLLLLLK','FFFFFFLLLKLLK','.FFFFFLLLLKKK','..FFFFLLLLLPP','...FFFFLLLLLP','.....FFFFFFFF'],
shiba:['...D.........','...DD........','...DID.......','...DIID......','...DDDFFFFFFF','...FFFFFFFFFF','...FFFFFFFFFF','...FFFFFFFFFF','...FFFFKKFFFF','..FFFFFKKFFLL','..FFFFFFLLLKK','..FFFFLLLLLLK','...FFLLLLKLLK','...FFLLLLLKKK','....FFLLLLLPP','.....FFLLLLLP','.......FFFFFF'],
cat:['.............','...D.........','...DD........','...DID.......','...DIIDDFFFFF','...FFFFFFFFFF','..FFFFFFFFFFF','..FFFFFFFFFFF','..FFFFFKKFFFF','..FFFFFKKFFFL','..FFFFFFFFLLJ','..FFFFFFFLLLK','...FFFFFFLKLK','...FFFFFFLLKL','....FFFFFLLLL','......FFFFFFF','.......FFFFFF']};
FR.maltese=FR.poodle.map((r,i)=>i===0?'.............':i===1?'.......TTTTTT':i===2?'.....TTTTTTTT':i===3?'...FFTTTTTTTT':i===4?'..FFFFFTTTTTT':i===14?'.DDDFFLLLLLPP':i===15?'.DDD.FFLLLLLP':i===16?'..D..FFFFLLLL':r);
FR.retriever=FR.poodle.map((r,i)=>i<3?'.............':i===3?'.......FFFFFF':i===4?'.....FFFFFFFF':i===14?'..D..FFFLLLPP':i===15?'.....FFFFLLLP':r);FR.dachshund=FR.retriever;
FR.poodle=['.......TTTTTT','.....TTTTTTTT','...TTTTTTTTTT','..TTTTTTTTTTT','..TTTFTTTTTTT','.TTFFTTFTTTFT','.FFFFFFFTFFFF','DDFFFFFFFFFFF','DDDFFFFFFFFFF','DDDFFFFFFFFFF','DDDFFFFFFFFFF','DDDDFFFFFFFFF','DDDDFFFFFFFFF','DDDDFFFFFFFFF','.DDD.FFFFFFFF','.DD..FFFFFFFF','......FFFFFFF'];
// D 얼굴: 점 눈, 작은 코와 입
for(const k in FR){const keep=!['poodle','maltese'].includes(k);FR[k]=FR[k].map((r,y)=>{if(y<8)return r;let a=[...r.replace(/[KPJ]/g,keep&&y>8&&r.includes('L')?'L':'F')];if(!keep)a=a.map(c=>c==='L'?'F':c);const cat=k==='cat';if(y===9||y===10)a[7]=a[8]='K';if(y===11){a[12]=cat?'J':'K';if(!cat)a[11]='K'}if(y===12||y===13)a[12]='K';if(y===14)a[11]='K';return a.join('')})}
const FW={poodle:7,maltese:8,spitz:8,shiba:7,retriever:7,dachshund:7,cat:6};
function frontHead(o){const r=FR[SP.tpl].map((h,y)=>[...(h+[...h].reverse().join(''))].map((c,x)=>mark(x,y,c,'fhead')));const dk=x=>lum(pal()[r[6][x]]||SP.c.F)<60;
 for(const xs of[[7,8],[17,18]]){const under=r[8][xs[0]],k=dk(xs[0])?'e':'K';if(o.shut){for(const x of xs)r[9][x]=under;for(const x of[xs[0]-1,...xs,xs[1]+1])r[10][x]=k}else if(k==='e')r[9][xs[0]]='e'}
 if(o.closed)for(let y=13;y<16;y++)for(let x=0;x<26;x++)if(r[y][x]==='P')r[y][x]=y===13?'K':'L';
 return r.map(a=>a.join(''))}
function frontFrame(o){const g=grid(W,H),y0=17+Math.max(0,TPL[SP.tpl].b[0]-17),w=FW[SP.tpl],bob=o.breath?1:0,hy=y0-16+bob+(o.nod||0),L=21-w,R=20+w,X0=8,lg=31;
 const tail=TAILS[TPL[SP.tpl].tail];tail.forEach((r,j)=>[...r].forEach((c,i)=>put(g,R+r.length-1-i-(o.wag||0),(o.sit?34-tail.length:y0+2)+j,mark(i,j,c,'tail'))));
 
 const h=o.hang||0;for(const s of[0,1])for(let y=lg-2;y<FLOOR;y++)for(let i=0;i<4+(y>=FLOOR-(o.sit?1:2)?1:0);i++){const sp=o.sit?2:1,x=s?R-sp-3+i:L+sp+3-i;put(g,x+(h>1?(s?1:-1):0),y,mark(x,y,'F','leg'))}
 for(let y=y0;y<lg;y++)for(let x=L+(y===y0||y===lg-1?1:0);x<=R-(y===y0||y===lg-1?1:0);x++)put(g,x,y,mark(x,y,'F','fbody'));
 if(o.sit)for(let y=28;y<FLOOR;y++){const q=y===28?1:y<FLOOR-1?3:4;for(let i=0;i<q;i++){put(g,L-1-i+1,y,mark(L-i,y,'F','leg'));put(g,R+i,y,mark(R+i,y,'F','leg'))}}
 const k=SP.outfit,ye=Math.min(y0+11,lg-2);if(['flower','stripe','dot'].includes(k)){for(let y=y0;y<=ye;y++)for(let x=L+(y===y0?1:0);x<=R-(y===y0?1:0);x++)put(g,x,y,k==='stripe'&&(y-y0)%4>1?'W':'G');
  if(k==='dot')for(const[x,y]of[[L+2,4],[R-3,4],[20,7],[L+2,9],[R-3,9]])if(y0+y<ye)for(const[i,j]of[[0,0],[1,0],[0,1],[1,1]])put(g,x+i,y0+y+j,'W');
  if(k==='flower'){for(const[x,y]of[[L+2,5],[R-2,5],[L+3,9],[R-3,9]]){if(y0+y+1>ye)continue;put(g,x,y0+y-1,'W');put(g,x-1,y0+y,'W');put(g,x+1,y0+y,'W');put(g,x,y0+y+1,'W');put(g,x,y0+y,'V')}
   for(let i=0;i<6;i++){put(g,L+2+i,y0+1+i,'O');put(g,L+3+i,y0+1+i,'O');put(g,R-2-i,y0+1+i,'O');put(g,R-3-i,y0+1+i,'O')}for(let y=y0+6;y<=ye;y++){put(g,20,y,'O');put(g,21,y,'O')}for(const[x,y]of[[20,6],[21,6],[20,7],[21,7]])put(g,x,y0+y,'B')}}
 if(k!=='none'){const c=k==='scarf'?'G':'O';for(let x=L+1;x<=R-1;x++){put(g,x,y0+1+bob,c);if(k==='scarf')put(g,x,y0+2+bob,x%3?'G':'W')}if(k==='scarf')for(let j=0;j<4;j++)for(let x=17+j;x<=24-j;x++)put(g,x,y0+3+j+bob,(x+j)%3?'G':'W');else{put(g,20,y0+2+bob,'V');put(g,21,y0+2+bob,'V')}}
 stamp(g,frontHead(o),X0,hy);return g}
const HW=58,HH=68,HC=28,PLATE=32.5;
// 크리스마스 트리 집. ph: 전구 깜빡임 단계
function house(nap,ph=0){const g=grid(HW,HH),dx=x=>Math.abs(x-27.5);
 const tiers=[[30,63,9,25],[17,41,5,19],[6,24,1,13]];
 tiers.forEach(([y0,y1,w0,w1],ti)=>{for(let y=y0;y<=y1;y++){const w=w0+(w1-w0)*(y-y0)/(y1-y0);for(let x=0;x<HW;x++){const d=dx(x);if(d>w)continue;put(g,x,y,d>w-2&&(y+ti)%5<3&&y<y1-3?'W':(x*5+y*3)%11===0?'3':'1')}}
  // 층 끝에 쌓인 눈
  if(ti)for(let x=0;x<HW;x++){const d=dx(x);if(d<=w1){const h=[2,3,4,3,2,1][Math.floor(d)%6];for(let k=0;k<h;k++)put(g,x,y1-1+k,k===h-1&&h>2?'2':'W')}}
  // 전구 줄
  if(ti===0)return;for(let x=0;x<HW;x++){const d=dx(x),y=Math.round(y1-8+(d/w1)**2*-4+3);if(d<w1*.72)put(g,x,y,'3');if(d<w1*.7&&Math.floor(d)%4===1){const i=(Math.floor(d/4)+ph+ti)%3;put(g,x,y+1,['V','R','B'][i])}}});
 for(const[x,y,c]of[[8,55,'S'],[46,55,'S'],[11,47,'V'],[43,47,'V'],[17,24,'S'],[37,24,'S'],[24,15,'S'],[30,18,'V'],[13,41,'R'],[41,41,'R'],[5,60,'V'],[49,60,'V']]){for(const[i,j]of[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[1,2],[1,-1]])put(g,x+i,y+j,c);put(g,x,y,'W')}
 // 별
 ['....VV....','....VV....','...VVVV...','VVVVVVVVVV','.VVVVVVVV.','..VVVVVV..','..VVVVVV..','.VVV..VVV.','.V......V.'].forEach((r,j)=>[...r].forEach((c,i)=>put(g,23+i,j,c)));
 // 지팡이 사탕 무늬 문
 for(let y=38;y<64;y++)for(let x=12;x<=43;x++){const d=dx(x),top=51,q=y<top?Math.hypot(d,y-top):d;if(q<=10.6)put(g,x,y,'H');else if(q<=13)put(g,x,y,(x+y)%6<3?'U':'W')}
 for(let x=18;x<=37;x++)for(let y=60;y<64;y++)if(y>60||x%5!==0)put(g,x,y,'Q');
 // 이름표
 for(let x=20;x<=35;x++)for(let y=29;y<36;y++)if((x>20&&x<35&&y>29&&y<35)||((x<23||x>32)&&y!==32))put(g,x,y,'W');
 // 선물 상자
 for(const[x0,y0,w,h,c,r]of[[46,55,9,9,'U','V'],[2,57,7,7,'B','W']])for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)put(g,x,y,x===x0+(w>>1)||y===y0+2?r:c);
 for(const[x,y]of[[48,53],[49,54],[51,54],[52,53],[50,54]])put(g,x,y,'V');for(const[x,y]of[[4,56],[6,56],[5,56]])put(g,x,y,'W');
 if(nap)stamp(g,frontHead({shut:1,closed:1}),15,47);
 // 눈 쌓인 바닥
 for(let x=0;x<HW;x++){const t=63+[0,0,1,1,0,-1,-1,0][(x>>1)%8]+(x<2||x>55?2:0);for(let y=Math.max(t,x>14&&x<41?64:0);y<HH;y++)put(g,x,y,y>65&&(x+y)%7===0?'2':'W')}
 return g}
// 빈 칸에만 내리는 눈
function snow(g,t){const o=g.map(r=>[...r]);for(let i=0;i<16;i++){const y=Math.floor((i*13.7+t*(3+i%3))%(HH-5)),x=Math.floor(i*11.3+Math.sin(t*.7+i)*2+HW)%HW;if(o[y][x]==='.')o[y][x]=i%3?'W':'2'}return o}
const SPX={7:'#94506f',8:'#7a3e5a',9:'#f5c95c',a:'#8fc463',b:'#b4dc88',c:'#dff0c0',d:'#7fc9a6',f:'#eaf8f0'};
const SNACK={sweetpotato:['....777777....','..7777777999..','.7787777799999','7777777779999.','7778777779999.','777777877999..','.77777777799..','..7777787777..','....777777....'],cabbage:['....aabbaa....','..aabbbbbbaa..','.abbbccccbbba.','aabbccbbccbbaa','aabcbbccbbcbaa','aabbbcbbcbbbaa','aaabbcbbcbbaaa','.aaabbccbbaaa.','..aaaaccaaaa..'],gum:['..............','.dd........dd.','dddd......dddd','ddddfddfddfddd','.ddfddfddfddd.','.dfddfddfdddd.','dddfddfddfdddd','dddd......dddd','.dd........dd.']};
function snack(kind,bites){const g=(kind==='carrot'?CARROT.map(r=>r.map(c=>c==='K'||c==='P'?'4':c)):SNACK[kind].map(s=>[...s])).map(r=>[...r]);const w=Math.round(bites*g[0].length/4);g.forEach((r,y)=>{for(let x=0;x<w+(bites?[1,0,-1,0,1,1,0,-1,0][y%9]:0);x++)r[x]='.'});return canvas(g,{...pal(),...SPX})}
// 솜사탕처럼 부푼 털: 털 바깥으로 올록볼록하게 두 칸 넓힘
function fluff(g,o){const keep=new Set(['F','Y','T','D','E','L','M','m']);for(let n=0;n<2;n++){const o=g.map(r=>[...r]);for(let y=0;y<FLOOR;y++)for(let x=0;x<W;x++){if(o[y][x]!=='.')continue;if(n===1&&(x*3+y*5)%7<2)continue;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const c=(o[y+j]||[])[x+i];if(c&&(keep.has(c)||c==='w')){g[y][x]='w';break}}}}for(let y=0;y<FLOOR-2;y++)for(let x=1;x<W-2;x++)if(keep.has(g[y][x])&&keep.has(g[y][x+1])&&((x*73856093^y*19349663)>>>3)%41===0&&!(o&&o.front&&y>7&&y<22&&x>13&&x<28)){g[y][x]='w';g[y][x+1]='w';if(g[y+1]&&keep.has(g[y+1][x+2]))g[y+1][x+2]='w'}return g}
// 거품: 얼굴만 남기고 덮음
function foamOn(g,amt,ph){const c=(x,y,q)=>{for(let j=-q;j<=q;j++)for(let i=-q;i<=q;i++)if(i*i+j*j<=q*q+1)put(g,x+i,y+j,(i+j*2+ph)%5===0||i*i+j*j>q*q-1&&j>0?'2':'W')};const hy=2+Math.max(0,TPL[SP.tpl].b[0]-17);
 for(let i=0;i<54;i++){if(i/54>amt)break;const a=i*23%54;c(9+(a*5)%27,hy+18+(a*7)%17,2+a%2)}for(let i=0;i<16;i++){if(i/16>amt)break;const q=Math.PI*.93+(i*7%16)*(Math.PI*1.14/15);c(Math.round(20.5+Math.cos(q)*13),Math.round(hy+9+Math.sin(q)*9),2+i%2)}return g}
const HEART=['.RR.RR.','RWRRRRR','RRRRRRR','.RRRRR.','..RRR..','...R...'].map(s=>[...s]);
// 당근인형
const CARROT=['...........6.6..','....44444..66.6.','..444444444.666.','.444444K4544666.','44454444444466..','.4444PP44444666.','..44444K454.666.','....44444..66.6.','...........6..6.'].map(s=>[...s]);
function canvas(g,pl=pal()){const c=document.createElement('canvas');c.width=g[0].length;c.height=g.length;const q=c.getContext('2d');g.forEach((r,y)=>r.forEach((k,x)=>{if(k!=='.'){q.fillStyle=pl[k];q.fillRect(x,y,1,1)}}));return c}
const make=o=>{const base=SP;if(o.fluffy||o.foam!=null)SP={...SP,outfit:'none'};let g=o.front?frontFrame(o):frame(o);if(o.fluffy)g=fluff(g,o);if(o.foam)foamOn(g,o.foam,o.ph||0);SP=base;return g};
let cache={};const dog=o=>{const k=JSON.stringify(o);return cache[k]||=canvas(make(o))};
const houseCanvas=(roof,nap,t=0)=>{const ph=Math.floor(t*1.5)%3,k='h'+!!nap+ph,g=cache[k]||=house(nap,ph);return canvas(snow(g,Math.floor(t*4)/4),{...pal(),S:ROOF[roof]||ROOF.red})};
const houseSolid=(x,y)=>{const g=cache.solid||=house(false);return!!g[y]&&!!g[y][x]&&g[y][x]!=='.'};
const setSpec=p=>{if(p&&p.c&&p.c.F&&!p.c.Y)p={...p,c:{...p.c,Y:p.c.F}};SP={...DEFAULT,...p,c:{...DEFAULT.c,...(p&&p.c)}};if(!TPL[SP.tpl])SP.tpl='poodle';cache={}};
window.Pixel={get PAL(){return pal()},setSpec,DEFAULT,TPL,shade,W,H,FLOOR,HW,HH,HC,PLATE,houseSolid,FR,frame,frontFrame,house,dog,houseCanvas,carrot:()=>canvas(CARROT),heart:()=>canvas(HEART),snack,canvas};
})();
