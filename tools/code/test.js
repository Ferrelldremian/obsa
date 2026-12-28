const L=require('../../games/code/lang.js'),G=require('../../games/code/games.js');let ok=0,bad=0;
function run(src,max=1e6){const out=[];const m=new L.Machine({show:v=>out.push(L.show(v)),word:(w,a)=>{if(w==='say')out.push(a[0]);if(w==='load')return a[1];if(['left','right','up','down','tap','touch'].includes(w))return false;if(w.startsWith('touch')||w==='time')return 0;}});
 try{m.start(L.compile(src));let n=0,r;while((r=m.run())!=='done'&&n++<200)if(r==='ask')m.answer('7');else if(r==='busy'&&n>50)break;}catch(e){if(!(e instanceof L.DrexError))throw e;out.push(`E${e.line}: ${e.message}`)}return out.join('|')}
function t(src,want){const g=run(src);if(want instanceof RegExp?want.test(g):g===want)ok++;else{bad++;console.log('BAD',JSON.stringify(src),'\n  got ',g,'\n  want',want)}}
t('say 2+3*4','14');t('say (2+3)*4','20');t('say -2^2','-4');t('say 7%3, " ", -1%10','1 9');t('say 10-3-2','5');
t('x=5\nx+=2\nsay x','7');t('repeat 3 times\nsay "a"\nend','a|a|a');t('for i=1 to 7 step 3\nsay i\nend','1|4|7');t('for i=3 to 1 step -1\nsay i\nend','3|2|1');
t('to sq x\nreturn x*x\nend\nsay sq(5)','25');t('to f n\nif n<2\nreturn n\nend\nreturn f(n-1)+f(n-2)\nend\nsay f(15)','610');
t('to hi a, b\nsay a+b\nend\nhi 1, 2\nhi(3,4)\nhi (1+1)*2, 1','3|7|5');
t('x=1\nto f\nx=2\ny=5\nend\nf\nsay x','2');t('to f\ny=5\nend\nf\nsay y',/don't know "y"/);
t('l=[1,2,3]\nadd l,9\nremove l,1\nl[1]+=10\nsay l','[12, 3, 9]');t('l=[[1,2],[3,4]]\nl[2][1]=8\nsay l','[[1, 2], [8, 4]]');
t('l=[1]\nsay l[4]',/^E2: Place 4/);t('if 1=2\nsay 1\nelse if 2=2\nsay 2\nelse\nsay 3\nend\nsay "z"','2|z');
t('while true\nbreak\nend\nsay 1','1');t('for i=1 to 3\nfor j=1 to 3\nif j=2\nbreak\nend\nsay i*10+j\nend\nend','11|21|31');
t('say 1 and 0 or 5','5');t('say not (1=1)','false');t('say “hi”','hi');t('SAY 1','1');
t('scoer=1\nsay score',/^E2: I don't know "score"\. Did you mean "scoer"/);t('bax 1,2,3,4',/^E1: .*Did you mean "box"/);t('box 1,2',/needs 4 values, but got 2/);
t('if 1\nsay 2',/^E1: This "if" needs an "end"/);t('say 1\nend',/^E2.*nothing to close/);t('say "a" * 2',/works on numbers/);t('say 1/0',/divide by 0/);
t('to f\nf\nend\nf',/never stops/);t('red = 1',/already a word/);t('2+2',/Try: say 2\+2/);t('say box',/isn't a value/);t('say random',/needs brackets/);t('a=ask("x")\nsay a+1','71');
t('x = 5 5',/didn't expect "5"/);t('say (1',/expected "\)"/);t('to f a\nsay a\nend\nf',/needs 1 value/);t('say "a',/need a "/);t('x = @',/don't know what "@"/);t('say 0.1+0.2','0.3');
const k=L.compile('speed = 1.5\nx = 3\nx += 1\nto f\nz = 2\nend').knobs;(k.length===1&&k[0].name==='speed'&&k[0].value===1.5)?ok++:(bad++,console.log('knobs',k));
t('while true\nend','');
t('x = "aaaaaaaaaa"\nrepeat 40\nx = x + x\nend',/too long/);t('l=[1]\nadd l, l\nsay len(l)','2');{const r=run('l=[1]\nadd l, l\nadd l, l\nsay l');r.length<9000?ok++:(bad++,console.log('list in itself',r.length))}
{const l=[1];l.push(l,l);JSON.stringify(L.plain(l)).length<20000?ok++:(bad++,console.log('plain'))}
for(const n in G){try{const p=L.compile(G[n]);console.log(n,G[n].split('\n').length-1,'lines',p.main.ops.length+Object.values(p.funcs).reduce((s,c)=>s+c.ops.length,0),'steps; knobs',p.knobs.map(k=>k.name).join());if(L.tidy(G[n])!==G[n]){bad++;console.log('tidy differs',n)}}catch(e){bad++;console.log('GAME',n,e.line,e.message)}}
console.log(ok,'ok',bad,'bad');
