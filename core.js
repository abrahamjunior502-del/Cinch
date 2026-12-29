global.setInterval=()=>0;global.__CINCH_TEST__=true;
const src=require('fs').readFileSync(require('path').join(__dirname,'index.html'),'utf8').split('<script>')[1].split('</script>')[0];
const arg=process.argv[2],btns=[];
const ctx=new Proxy({},{get:(t,k)=>k in t?t[k]:()=>ctx,set:(t,k,v)=>(t[k]=v,true)});
const el=()=>({getContext:()=>ctx,clientWidth:390,clientHeight:750,append(b){btns.push(b)},setPointerCapture(){},getBoundingClientRect:()=>({left:0,top:0})});
const els={menu:{...el(),set innerHTML(v){btns.length=0}}};global.window=global;
global.document={getElementById:i=>els[i]??=el(),createElement:el,addEventListener(){}};
global.localStorage={getItem:k=>arg=='bad'?'{oops':arg=='v1'&&k=='cinch-v1'?'{"night":4,"patches":[],"best":99}':null,setItem(){}};
global.addEventListener=()=>{};global.requestAnimationFrame=f=>{global.F=f};
eval(src+`
if(arg){console.log(arg,'boots:',state,'journey night',save.journey,'best',save.best.journey)}else{
let now=0;const run=n=>{for(let i=0;i<n;i++)F(now+=1000/60)};
const ok=(name,v)=>{if(!v)process.exitCode=1;console.log(v?'pass':'FAIL',name)};
const ev=(x,y)=>({clientX:x,clientY:y,pointerId:1});
const m=(x,y,kind='moth')=>({kind,x,y,p:0,chew:0,age:0,drop:3,hp:3,tx:x,ty:y});
const sweep=()=>{cv.onpointerdown(ev(60,400));cv.onpointermove(ev(200,401));run(1);cv.onpointermove(ev(330,400));cv.onpointerup(ev(0,0));run(40)};
const press=t=>btns.find(b=>b.textContent.includes(t)).onclick();
begin('journey',1);things=[m(120,400),m(260,400)];holes=[{x:190,y:400,b:2,a:0}];sweep();ok('knot mends and scores',!holes.length&&score>0&&stats.long==2);
begin('journey',4);things=[m(200,400,'ember')];sweep();ok('ember snaps thread',thread===null&&score==0);
begin('journey',8);things=[m(100,200,'split')];things[0].age=8.99;run(2);ok('split divides',things.filter(t=>t.kind=='mite').length==2);
begin('journey',5);things=[m(100,200,'cinder')];things[0].drop=0;run(2);const sp=things.find(t=>t.kind=='ember'&&t.life);const had=!!sp;things=things.filter(t=>t.kind=='ember');run(300);ok('ember moth spark appears then expires',had&&!things.includes(sp));
begin('journey',9);let hp=[];for(let i=0;i<3;i++){things=[m(150,400,'queen'),...[m(250,400)]].map(t=>(t.kind=='queen'&&i&&(t.hp=3-i),t));sweep();hp.push(things.some(t=>t.kind=='queen'))}ok('queen needs three knots',hp.join()=='true,true,false');
Ads.MOCK=true;begin('journey',2);run(4000);ok('idle run is lost',state=='lost'||state=='done');
press('Watch an ad');press('skipped');ok('failed ad gives nothing',state=='done'&&!revived);
press('Watch an ad');press('completed');ok('completed ad revives',state=='play'&&!holes.length);
run(4000);ok('only one revive',!btns.some(b=>b.textContent.includes('Watch')));
begin('endless',1);time=30;run(1);ok('endless advances wave',night==2&&state=='play');
pause();ok('pause',state=='pause');press('Resume');ok('resume',state=='play');
begin('journey',1);holes=[];time=NIGHT_LEN;run(1);ok('dawn reveals quilt',state=='reveal'&&save.journey==2&&save.nightsRestored>=1);run(60);cv.onpointerdown(ev(9,300));press('Next night');ok('next night starts',night==2&&state=='play');
home();ok('home offers continue',btns[0].textContent.includes('Continue'));ok('home exposes Loom legacy',btns.some(b=>b.textContent.includes('Loom')));press('Loom');ok('legacy shows restored-night progress',btns.some(b=>b.textContent.includes('Back')));
for(const k of[2,4]){let out=[];for(let n=1;n<=9;n++){let w=0;for(let r=0;r<10;r++){begin('journey',n);
 for(let f=0;f<6000&&state=='play';f++){run(1);if(f%150==0&&!knot){const M=things.filter(t=>isMoth(t)&&t.x>0&&t.x<W),o=M.find(t=>t.kind=='queen')||holes[0]||{x:195,y:400},D=a=>Math.hypot(a.x-o.x,a.y-o.y);
  const h=M.sort((a,b)=>D(a)-D(b)).slice(0,k);if(h.length>1){h.forEach(t=>t.held=true);knot={h,c:center(h),from:h.map(t=>({x:t.x,y:t.y})),t:0}}}}
 if(state=='reveal')w++}out.push(w)}console.log('bot knots of',k,'wins per 10, nights 1-9:',out.join(' '))}
}`);
