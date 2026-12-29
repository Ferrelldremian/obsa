import * as C from "../../games/years/core.js"; let bad=0;
for(let s=1;s<400;s++){const P=C.plan(s),A=C.fresh(),B=C.fresh(),t=(e,i,id)=>{const S=e?B:A,r=C.tap(i,e,id,S,P);C.merge(A,JSON.parse(JSON.stringify(B)));C.merge(B,JSON.parse(JSON.stringify(A)));return r};
t(0,0,"pot"+(P.pot+1)%3);t(1,0,"tree");t(1,0,"gate");if(C.chapter(A)!==0)bad++;t(0,0,"pot"+P.pot);t(1,0,"tree");t(1,0,"gate");if(C.chapter(A)!==1)bad++;
C.clock(A,P,P.h,P.m);C.merge(B,A);t(0,1,["board","vase","fire"][(P.hide+1)%3]);t(1,1,["board","vase","fire"][(P.hide+1)%3]);t(1,1,"photo");if(C.chapter(B)!==1)bad++;t(0,1,["board","vase","fire"][P.hide]);t(1,1,["board","vase","fire"][P.hide]);t(1,1,"photo");if(C.chapter(A)!==2)bad++;
P.cook.forEach(j=>t(0,2,"jar"+j));if(!t(1,2,"tile").say.includes(P.code))bad++;C.code(A,P,P.code);C.merge(B,A);if(C.chapter(B)!==3)bad++;
P.lev.forEach((v,n)=>v&&t(0,3,"lev"+n));t(1,3,"hatch");if(C.chapter(A)!==4)bad++;t(0,4,"note"+P.tune[0]);P.tune.forEach(n=>t(0,4,"note"+n));t(1,4,"panel");if(C.chapter(A)!==5){bad++;}
t(0,5,"stamp"+P.stamp);t(0,5,"box");t(1,5,"box");C.date(A,P.day,P.mon);t(0,5,"box");t(1,5,"box");if(C.chapter(B)!==6)bad++;}
console.log(bad ? bad + " problems" : "all fine");
