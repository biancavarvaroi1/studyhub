"use strict";
(()=>{
const A=window.CEL_ACADEMY;if(!A)return;
const S=(q,a,u,h,why)=>({q,a,u,h,why});
const src=(letter,p)=>'Examen CEL – 30.01.2026, subiectul '+letter+', problema '+p+'. Date verificate în fotografia originală; soluție proprie, nu barem oficial.';
const P=(letter,p,title,desc,steps,model)=>({title:'Examen '+letter+' · P'+p+' · '+title,desc,steps,model,source:src(letter,p),exam:letter,examProblem:p});
const variant=(letter,vals)=>{
const [I,R1,R2,R3,RL,E,R,C,t,goal,RF,CF,f1,f2,VR,ra,rb,sat,offset,amp,fs,gi,gf,gs,ga,gt]=vals;
const r=(R1+R2)*R3/(R1+R2+R3),inn=I*R1/(R1+R2),u=inn*r,i=u/(r+RL);
const p1=P(letter,1,'Thévenin și Norton','Sursa de curent '+I+' A; R1='+R1+' Ω în paralel cu sursa; R2='+R2+' Ω între noduri; R3='+R3+' Ω la ieșire; RL='+RL/1000+' kΩ la bornele a,b.',[
S('Scurtcircuitează a,b fără sarcină. Care este curentul Norton?',inn,'A','R3 este ocolit. Curentul sursei se împarte între R1 și R2. IN=I·R1/(R1+R2).','Divizorul de curent folosește rezistența ramurii opuse: '+I+'×'+R1+'/('+R1+'+'+R2+').'),
S('Pasivizează sursa de curent. R1 și R2 în serie: cât obții?',R1+R2,'Ω','Sursa de curent ideală este înlocuită cu întrerupere.','Privind din a,b, curentul de test prin R2 trece apoi prin R1.'),
S('Rezistența echivalentă la borne?',r,'Ω','RTh=(R1+R2)∥R3.','Produsul rezistențelor împărțit la suma lor.'),
S('Tensiunea Thévenin?',u,'V','UTh=IN·RTh.','Tensiunea în gol: nu confunda cu tensiunea sub sarcină.'),
S('Tensiunea pe RL după reconectare?',i*RL,'V','UL=UTh·RL/(RTh+RL).','RL este în Ω, nu în kΩ.'),
S('Curentul prin sarcină în mA?',i*1000,'mA','IL=UL/RL; în A dacă RL în Ω, apoi ×1000.','Deoarece RTh este mult mai mică decât RL, comportamentul este aproximativ al unei surse de tensiune pentru această sarcină.')],['nortonExam',[I,R1,R2,R3,RL/1000]]);
const tau=R*C*1e-9,ut=E*(1-Math.exp(-t*1e-6/tau)),tg=-tau*Math.log(1-goal/E);
const p2=P(letter,2,'Tranzitoriu RC','Condensator descărcat la t=0. E='+E+' V, R='+R+' Ω, C='+C+' nF. Se închide comutatorul. Calculează uC la '+t+' µs și timpul pentru '+goal+' V.',[
S('Capacitatea în F?',C*1e-9,'F','nano = 10⁻⁹.','Scrie în notație științifică.'),
S('Constanta de timp în ns?',tau*1e9,'ns','τ=RC, apoi ×10⁹.','La t=0 condensatorul este descărcat, la t→∞ tensiunea tinde la E.'),
S('Raportul t/τ pentru timpul cerut?',t*1e-6/tau,'','Transformă ambele durate în secunde.','Exponentul trebuie să fie fără unitate.'),
S('Tensiunea uC la t='+t+' µs?',ut,'V','uC=E(1−exp(−t/τ)).','Formula pornește de la uC(0)=0.'),
S('Timpul necesar pentru '+goal+' V, în µs?',tg*1e6,'µs','t=−τ ln(1−uC/E).','Izolează exponențiala, aplică ln și transformă s în µs.')],['examRC',[E,R,C,t,goal]]);
const f0=1/(2*Math.PI*RF*CF*1e-9),xl=(Math.sqrt(13)-3)/2,xh=(Math.sqrt(13)+3)/2;
const H=x=>x/Math.hypot(3*x,1-x*x);
const ph=x=>Math.atan2(1-x*x,3*x)*180/Math.PI;
const pp=[S('Frecvența centrală f0 în Hz?',f0,'Hz','f0=1/(2πRC).','C în F, R în Ω. La x=f/f0=1 câștigul este maxim, 1/3.'),S('Modulul maxim |H|?',1/3,'','Introdu x=1 în formula din subiect.','|H(1)|=1/3; banda la −3 dB se măsoară relativ la maxim, nu la 1.'),S('Limita inferioară a benzii la −3 dB, în Hz?',xl*f0,'Hz','La |H|=1/(3√2) rezultă |1−x²|=3x; rădăcina pozitivă mică este (√13−3)/2.','Înmulțești x inferior cu f0.'),S('Limita superioară a benzii, în Hz?',xh*f0,'Hz','Rădăcina pozitivă mare este (√13+3)/2.','Înmulțești x superior cu f0.')];
for(const f of [f1,f2]){let x=f/f0,h=H(x),phase=ph(x);pp.push(S('La f='+f+' Hz: x=f/f0?',x,'','Împarte frecvențele în Hz.','x este normalizat. Păstrează suficiente zecimale.'),S('La '+f+' Hz: amplitudinea ieșirii?',4*h,'V','Aout=4·x/√(9x²+(1−x²)²).','Intrarea are amplitudine 4 V.'),S('La '+f+' Hz: faza în grade?',phase,'°','φ=arctan((1−x²)/(3x)).','Faza este '+(phase>=0?'pozitivă (avans)':'negativă (întârziere)')+'. Expresia ieșirii: Aout·sin(2π·'+f+'t+φ). '+(f>=xl*f0&&f<=xh*f0?'În banda de trecere.':'În afara benzii de trecere.')+' Convenția folosită: −3 dB față de maxim.'))}
const p3=P(letter,3,'Filtru trece-bandă RC','C-R în serie la intrare, R și C în paralel la ieșire; ambele R='+RF+' Ω și ambele C='+CF+' nF. Intrări de amplitudine 4 V la '+f1+' și '+f2+' Hz. Folosește formula |H(x)|=x/√(9x²+(1−x²)²), faza arctan((1−x²)/(3x)).',pp,['examBand',[RF,CF,f1,f2]]);
const k=ra/rb,up=(1+k)*VR+k*sat,dn=(1+k)*VR-k*sat;
const p4=P(letter,4,'Comparator cu histerezis','Comparator neinversor cu reacție pozitivă. R1='+ra+' kΩ de la ui la +; R2='+rb+' kΩ de la uo la +; referință la intrarea −: '+(letter==='A'?'α=1/3 din +9 V':'două diode Si de 0,7 V, în serie')+'. Alimentare ±'+sat+' V. ui='+offset+'+'+amp+'sin(2π·'+fs+'t) V.',[
S('Tensiunea de referință la intrarea inversoare?',VR,'V',letter==='A'?'α·9 V.':'Două căderi directe de 0,7 V.','La momentul comutării, u+=u−=Vref.'),
S('Raportul R1/R2?',k,'','Împarte rezistențele în aceleași unități.','KCL în nodul +: (ui−Vref)/R1+(uo−Vref)/R2=0.'),
S('Pragul superior la creșterea intrării (ieșire inițial −E)?',up,'V','ui=(1+R1/R2)Vref−(R1/R2)uo; uo=−E.','Când ui trece în sus prin acest prag, ieșirea comută la +E.'),
S('Pragul inferior la scăderea intrării (ieșire inițial +E)?',dn,'V','Aceeași ecuație, dar uo=+E.','Când ui scade sub pragul inferior, ieșirea revine la −E. Între praguri păstrează starea anterioară.'),
S('Valoarea minimă a semnalului de intrare?',offset-amp,'V','Offset − amplitudine.','Semnalul coboară sub pragul inferior.'),
S('Valoarea maximă a semnalului de intrare?',offset+amp,'V','Offset + amplitudine.','Semnalul depășește și pragul superior; ambele comutări apar în fiecare perioadă. Deschide graficul pentru două perioade.')],['examSchmitt',[VR,ra,rb,sat,offset,amp,fs]]);
const non=letter==='B',gain=non?1+gf/gi:-gf/gi,peak=Math.abs(gain*ga);
const p5=P(letter,5,'Amplificator cu limitare','AO '+(non?'neinversor':'inversor')+', R1='+gi+' kΩ, R2='+gf+' kΩ, alimentare ±'+gs+' V, ui(t)='+ga+' sin(2π·'+gt+'t) V. Model ideal cu limitare la alimentare.',[
S('Câștigul în regiunea liniară?',gain,'',non?'Av=1+R2/R1.':'Av=−R2/R1.','Semnul câștigului stabilește dacă semnalul se inversează.'),
S('Amplitudinea ieșirii înainte de limitare?',peak,'V','|Av|·Ain.','Compară această amplitudine cu alimentarea.'),
S('Amplitudinea maximă a ieșirii reale în model?',Math.min(peak,gs),'V','Ieșirea este limitată la ±E.','Vârfurile se taie deoarece amplitudinea cerută depășește excursia disponibilă.'),
S('Perioada semnalului în ms?',1000/gt,'ms','T=1/f.','Două perioade durează '+(2000/gt)+' ms. Deschide graficul; ieșirea este clip(Av·ui,−E,+E).')],['examGain',[gain,gs,ga,gt]]);
return [p1,p2,p3,p4,p5];
};
const exams=[...variant('A',[4,6,2,8,12000,12,4,10,.1,5,560,270,900,4200,3,3,9,9,2,6,200,10,40,12,4,500]),...variant('B',[10,3,1,4,1000,9,16,1,.01,6,270,560,200,1200,1.4,10,20,12,3,8,800,60,240,9,3,500])];
const g=A.groups;g[2]=(g[2]||[]).filter(p=>!p.title.startsWith('Examen B'));for(const p of exams){const c=p.examProblem===1?2:p.examProblem<=3?4:p.examProblem===4?7:8;(g[c]||(g[c]=[])).push(p)}
window.CEL_EXAMS=exams;
const T=window.CEL_TEST;
window.CEL_EXAM_DRAW=(kind,v)=>{
if(!T)return '';
const graph=(max,lo,hi,fn,ref,xlabel,ylabel)=>T.graph({max,lo,hi,fn,ref,xlabel,ylabel});
if(kind==='examRC'){const [E,R,C,t,goal]=v,tau=R*C*1e-3;let max=Math.max(5*tau,t);return graph(max,0,E,x=>E*(1-Math.exp(-x/tau)),x=>goal,'t (µs)','uC (V)')}
if(kind==='examBand'){const [R,C,f1,f2]=v,f0=1/(2*Math.PI*R*C*1e-9),H=f=>{let x=f/f0;return x/Math.hypot(3*x,1-x*x)},p=f=>{let x=f/f0;return Math.atan2(1-x*x,3*x)};return [f1,f2].map(f=>'<h3>f = '+f+' Hz · două perioade</h3>'+graph(2000/f,-4,4,t=>4*H(f)*Math.sin(2*Math.PI*f*t/1000+p(f)),t=>4*Math.sin(2*Math.PI*f*t/1000),'t (ms)','u (V)')).join('')+'<p class="muted">Linie mov: ieșire. Linie punctată: intrare.</p>'}
if(kind==='examGain'){const [g,E,A,f]=v;return graph(2000/f,-Math.max(E,A),Math.max(E,A),t=>Math.max(-E,Math.min(E,g*A*Math.sin(2*Math.PI*f*t/1000))),t=>A*Math.sin(2*Math.PI*f*t/1000),'t (ms)','u (V)')+'<p class="muted">Mov: ieșire limitată; punctat: semnalul de intrare.</p>'}
if(kind==='examSchmitt'){const [vr,r1,r2,E,d,A,f]=v,k=r1/r2,up=(1+k)*vr+k*E,dn=(1+k)*vr-k*E;const input=t=>d+A*Math.sin(2*Math.PI*f*t/1000);let switchUp=Math.asin((up-d)/A),switchDown=Math.PI-Math.asin((dn-d)/A);if(switchUp<0)switchUp+=2*Math.PI;const output=t=>{let phase=(2*Math.PI*f*t/1000)%(2*Math.PI);return phase>=switchUp&&phase<switchDown?E:-E};return graph(2000/f,Math.min(-E,d-A),Math.max(E,d+A),output,input,'t (ms)','u (V)')+'<p class="muted">Mov: ieșire Schmitt, punctat: intrare. Se consideră regimul periodic, cu starea de la început compatibilă cu ciclul anterior.</p>'}
return '';
};
window.CEL_EXAM_GIVEN=(kind,v)=>{
const txt=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#35304d" font-size="12">'+String(s)+'</text>';
const wire=d=>'<path d="'+d+'" stroke="#514b66" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
const rh=(x,y,w,t)=>'<rect x="'+x+'" y="'+(y-8)+'" width="'+w+'" height="16" rx="2" fill="#fff1d2" stroke="#ad863a" stroke-width="1.5"/>'+txt(x+w/2,y-14,t);
const rv=(x,y,h,t)=>'<rect x="'+(x-8)+'" y="'+y+'" width="16" height="'+h+'" rx="2" fill="#fff1d2" stroke="#ad863a" stroke-width="1.5"/>'+txt(x+34,y+h/2+4,t);
const capV=(x,y,t)=>wire('M'+x+' '+(y-35)+'v29 m-15 0h30 m-30 12h30 m-15 0v29')+txt(x+39,y+4,t);
const ground=(x,y)=>wire('M'+x+' '+y+'v8 m-13 0h26 m-21 5h16 m-12 5h8');
const dot=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="#514b66"/>';
const svg=(body,desc)=>'<svg viewBox="0 0 360 224" class="cel-circuit" role="img" aria-label="'+desc+'">'+body+'</svg>';
if(kind==='nortonExam'){const [I,R1,R2,R3,RL]=v;return svg(wire('M35 88V44H142 M212 44H316 V75 M316 145V181H35V128 M113 44V75 M113 145V181 M250 44V75 M250 145V181')+'<circle cx="35" cy="108" r="20" fill="#e9e4ff" stroke="#6855c8" stroke-width="2"/>'+wire('M35 120V96 M29 102L35 96 41 102')+txt(35,78,I+' A')+rv(113,75,70,R1+' Ω')+rh(142,44,70,R2+' Ω')+rv(250,75,70,R3+' Ω')+rv(316,75,70,RL+' kΩ')+dot(113,44)+dot(113,181)+dot(250,44)+dot(250,181)+txt(285,36,'a')+txt(285,198,'b')+ground(180,181),'Circuitul cu sursă de curent și trei rezistoare, cu sarcina conectată')}
if(kind==='examRC'){const [E,R,C]=v;return svg(wire('M40 95V45H83 M83 45L111 30 M117 45H145 M225 45H290 V80 M290 150V180H40V135')+'<circle cx="40" cy="115" r="20" fill="#e9e4ff" stroke="#6855c8" stroke-width="2"/>'+txt(40,110,'+')+txt(40,128,'−')+txt(40,145,E+' V')+rh(145,45,80,R+' Ω')+capV(290,115,C+' nF')+dot(290,45)+dot(290,180)+txt(314,41,'a')+txt(314,195,'b')+ground(180,180),'Circuit de încărcare RC cu întrerupător')}
if(kind==='examBand'){const [R,C]=v;return svg(wire('M20 50H74 M74 35V65 M86 35V65 M86 50H125 M195 50H335 M235 50V77 M235 147V181H20 M300 50V77 M300 147V181H335')+rh(125,50,70,R+' Ω')+txt(80,24,C+' nF')+rv(235,77,70,R+' Ω')+capV(300,112,C+' nF')+dot(235,50)+dot(235,181)+dot(300,50)+dot(300,181)+txt(22,102,'ui')+txt(335,102,'uo')+ground(175,181),'Filtru RC trece-bandă, serie C R la intrare și R C paralel la ieșire')}
if(kind==='examSchmitt'){const [vr,r1,r2,E]=v;return svg('<path d="M150 76L150 166 248 121Z" fill="#eae5ff" stroke="#6855c8" stroke-width="2"/>'+wire('M20 99H35 M115 99H150 M135 99V34H162 M242 34H284V121 M248 121H335 M150 143H90V182')+rh(35,99,80,r1+' kΩ')+rh(162,34,80,r2+' kΩ')+dot(135,99)+dot(284,121)+txt(160,103,'+')+txt(160,148,'−')+txt(22,85,'ui')+txt(320,109,'uo')+txt(90,198,'Vref='+vr+' V')+txt(200,62,'+'+E+' V')+txt(200,185,'−'+E+' V'),'Comparator cu reacție pozitivă și referință la intrarea inversoare')}
if(kind==='examGain'){const [g,E,A,f]=v,non=g>0,rin=non?60:10,rf=non?240:40;let body='<path d="M155 76L155 166 253 121Z" fill="#eae5ff" stroke="#6855c8" stroke-width="2"/>'+wire('M35 99H50 M125 99H155 M140 99V34H172 M252 34H290V121 M253 121H335 M155 143H77')+rh(50,99,75,rin+' kΩ')+rh(172,34,80,rf+' kΩ')+dot(140,99)+dot(290,121)+txt(166,103,'−')+txt(166,148,'+')+txt(320,109,'uo')+txt(201,62,'+'+E+' V')+txt(201,185,'−'+E+' V');body+=non?ground(35,99)+txt(60,151,'ui'):txt(27,85,'ui')+ground(77,143);return svg(body,'Amplificator operațional '+(non?'neinversor':'inversor')+' cu reacție negativă')}
return '';
};

})();