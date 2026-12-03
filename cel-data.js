window.CEL_DATA=[
  {
    "n": "01",
    "title": "Noțiuni introductive",
    "sub": "Surse ideale și reale · Ohm · putere",
    "source": "BCE_2021CJ_01; culegere cap. 1 §1; suport CEL Cursul 1",
    "type": "source",
    "steps": [
      [
        "Ce înseamnă U, I, R?",
        "Tensiunea este diferența de potențial dintre două noduri. Curentul este sarcina transportată pe unitatea de timp. Rezistența limitează curentul. U în V, I în A, R în Ω. În circuitul desenat săgețile indică sensul convențional al curentului.",
        "U=R·I; P=U·I"
      ],
      [
        "Sursa ideală și cea reală",
        "O sursă ideală de tensiune păstrează E. O sursă reală are o rezistență internă Ri în serie. Pe Ri cade o parte din tensiune; sarcina primește restul. La gol, curentul este zero; la scurt, I=E/Ri în modelul real.",
        "I=E/(Ri+RL); UL=RL·I"
      ],
      [
        "Sursa reală de curent",
        "Modelul Norton are o sursă ideală de curent în paralel cu Ri. Curentul se împarte între Ri și RL. Echivalența cu sursa de tensiune: E=IN·Ri.",
        "IL=IN·Ri/(Ri+RL)"
      ],
      [
        "Unități și semnale",
        "1 kΩ=1000 Ω, 1 mA=0,001 A, 1 µA=10⁻⁶ A. Pentru o sinusoidă cu offset Vdc, amplitudine A și frecvență f, T=1/f, Vef=√(Vdc²+A²/2).",
        "V/kΩ=mA; V·mA=mW"
      ]
    ],
    "quiz": [
      [
        "Cât este curentul prin 3 kΩ la 9 V?",
        [
          "3 mA",
          "27 mA",
          "3 A"
        ],
        0,
        "9/3000=0,003 A."
      ],
      [
        "E=12 V, Ri=2 Ω, RL=4 Ω. Tensiunea pe sarcină?",
        [
          "12 V",
          "8 V",
          "4 V"
        ],
        1,
        "I=12/6=2 A, UL=4·2=8 V."
      ],
      [
        "Sursă de 10 V, Ri=2 Ω. Curentul Norton?",
        [
          "20 A",
          "0,2 A",
          "5 A"
        ],
        2,
        "IN=E/Ri=5 A."
      ]
    ]
  },
  {
    "n": "02",
    "title": "Teoreme fundamentale",
    "sub": "Kirchhoff · serie/paralel · Thévenin și Norton",
    "source": "Culegere cap. 1 §1; suport CEL Cursul 1 p.14 (exemplu de examen reconstruit)",
    "type": "thevenin",
    "steps": [
      [
        "Recunoaște nodurile",
        "Un nod grupează punctele conectate prin conductoare ideale. Rezistoarele sunt în paralel dacă au aceleași două noduri. În serie există o singură cale între ele, fără ramificație intermediară.",
        "Rserie=R1+R2; Rpar=R1R2/(R1+R2)"
      ],
      [
        "Legile lui Kirchhoff",
        "KCL: suma curenților care intră într-un nod este egală cu suma celor care ies. KVL: suma algebrică a tensiunilor pe un contur închis este zero. Alege sensurile arbitrar; un curent negativ circulă invers.",
        "ΣI=0; ΣU=0"
      ],
      [
        "Thévenin: tensiunea în gol",
        "Scoate sarcina RL, păstrează sursele active și calculează Uab. În divizorul din simulator UTh=E·R2/(R1+R2). Nu confunda această tensiune cu tensiunea sub sarcină.",
        "UTh=Uab în gol"
      ],
      [
        "Thévenin: rezistența echivalentă",
        "Anulează numai sursele independente: sursa ideală de tensiune devine scurt, cea de curent devine întrerupere. Privește din bornele a,b; pentru divizor, RTh=R1∥R2. Cu surse dependente folosește o sursă de test.",
        "RTh=R1∥R2"
      ],
      [
        "Norton și reconectarea sarcinii",
        "IN este curentul de scurtcircuit în model; RN=RTh. Reconectezi sarcina la modelul Thévenin. Exemplu didactic pe baza reconstrucției din suport: UTh=15 V, RTh=2 Ω, RL=1 kΩ ⇒ IL≈14,97 mA.",
        "IN=UTh/RTh; IL=UTh/(RTh+RL)"
      ]
    ],
    "quiz": [
      [
        "Cum se pasivizează o sursă ideală de curent independentă?",
        [
          "Scurtcircuit",
          "Circuit deschis",
          "Rezistor de 1 Ω"
        ],
        1,
        "Curentul impus devine zero."
      ],
      [
        "R1=3 Ω și R2=6 Ω în paralel. Rech?",
        [
          "9 Ω",
          "2 Ω",
          "18 Ω"
        ],
        1,
        "18/9=2 Ω."
      ],
      [
        "Ce este UTh?",
        [
          "Tensiunea în gol la borne",
          "Tensiunea pe sarcină la orice RL",
          "Curentul de scurtcircuit"
        ],
        0,
        "Scoți sarcina și lași sursele active."
      ]
    ]
  },
  {
    "n": "03",
    "title": "Componente pasive: rezistorul, condensatorul, bobina",
    "sub": "R · C · L · impedanță și energie",
    "source": "Fișa disciplinei §8.1; culegere cap. 1 §1; aplicații didactice",
    "type": "rlc",
    "steps": [
      [
        "Rezistorul",
        "Rezistorul disipă energie sub formă de căldură. În modelul ideal nu stochează energie; tensiunea și curentul sunt în fază.",
        "u=Ri; P=Ri²"
      ],
      [
        "Condensatorul",
        "Condensatorul stochează energie în câmp electric. Tensiunea lui nu poate sări în mod finit fără curent impulsiv. În regim staționar DC ideal este circuit deschis.",
        "i=C·du/dt; W=Cu²/2; XC=1/(2πfC)"
      ],
      [
        "Bobina",
        "Bobina stochează energie în câmp magnetic. Curentul prin ea este continuu în lipsa tensiunilor impulsive. În regim staționar DC ideal se comportă ca un scurtcircuit.",
        "u=L·di/dt; W=Li²/2; XL=2πfL"
      ],
      [
        "Regim sinusoidal",
        "Impedanțele complexe: ZR=R, ZC=1/(jωC), ZL=jωL. În serie Z=R+j(XL−XC). La rezonanță serie, XL=XC; impedanța este R în modelul ideal.",
        "f0=1/(2π√LC)"
      ]
    ],
    "quiz": [
      [
        "La DC staționar, un condensator ideal este:",
        [
          "Scurt",
          "Întrerupere",
          "Sursă de curent"
        ],
        1,
        "i=C du/dt=0."
      ],
      [
        "Dacă frecvența crește, XC:",
        [
          "Crește",
          "Scade",
          "Nu se schimbă"
        ],
        1,
        "XC=1/(2πfC)."
      ],
      [
        "Ce mărime nu sare prin bobină în condiții obișnuite?",
        [
          "Curentul",
          "Tensiunea",
          "Rezistența"
        ],
        0,
        "Curentul prin L este continuu."
      ]
    ]
  },
  {
    "n": "04",
    "title": "Comportarea în timp și în frecvență a circuitelor RC",
    "sub": "Încărcare · descărcare · filtre",
    "source": "BCE_2021CJ_02; culegere cap.1 §2–3",
    "type": "rc",
    "steps": [
      [
        "Constanta de timp",
        "La conectarea unei trepte de tensiune, condensatorul se încarcă treptat prin R. τ=RC. După o constantă de timp ajunge la 63,2% din variația totală.",
        "τ=RC; uC(t)=Ufinal+(Uinițial−Ufinal)e^(−t/τ)"
      ],
      [
        "Descărcarea",
        "Când condensatorul încărcat se descarcă prin R către zero, tensiunea scade exponențial. După τ rămâne 36,8%; după 5τ aproximativ 0,7%.",
        "uC(t)=U0·e^(−t/τ)"
      ],
      [
        "Filtrul trece-jos",
        "R în serie, C la masă, ieșirea pe C. La frecvențe mici, ieșirea urmărește intrarea; la frecvențe mari se atenuează. La f0, amplitudinea este 1/√2 din cea de intrare.",
        "H(jω)=1/(1+jωRC); f0=1/(2πRC)"
      ],
      [
        "Filtrul trece-sus",
        "C în serie, R la masă, ieșirea pe R. Frecvențele joase sunt atenuate; cele mari trec. Faza este pozitivă pentru trece-sus și negativă pentru trece-jos.",
        "H(jω)=jωRC/(1+jωRC)"
      ]
    ],
    "quiz": [
      [
        "R=10 kΩ, C=100 nF. τ?",
        [
          "1 s",
          "1 ms",
          "10 ms"
        ],
        1,
        "10000·10⁻⁷=0,001 s."
      ],
      [
        "La t=τ, încărcare de la 0, uC/E?",
        [
          "0,632",
          "1",
          "0,368"
        ],
        0,
        "1−e⁻¹≈0,632."
      ],
      [
        "La frecvența de tăiere, |H|?",
        [
          "1",
          "0",
          "0,707"
        ],
        2,
        "−3 dB: 1/√2."
      ]
    ]
  },
  {
    "n": "05",
    "title": "Dioda semiconductoare",
    "sub": "Joncțiune PN · polarizare · prag",
    "source": "BCE_2021CJ_03; culegere cap.2 §1",
    "type": "diode",
    "steps": [
      [
        "Joncțiunea PN",
        "În semiconductorul n purtătorii majoritari sunt electronii, iar în p golurile. La joncțiune se formează o zonă de golire. Anodul este zona p, catodul zona n.",
        "uD=uA−uK"
      ],
      [
        "Polarizare directă",
        "Dacă anodul este mai pozitiv, bariera scade și dioda poate conduce. Pentru calculele simple folosim modelul cu prag fix aproximativ 0,7 V pentru siliciu; pragul real depinde de curent și temperatură.",
        "ID≈(E−0,7)/R dacă E>0,7 V"
      ],
      [
        "Polarizare inversă",
        "Dioda blochează aproximativ curentul până la străpungere; modelul simplificat o tratează ca întrerupere. Nu folosi modelul în afara regimului presupus.",
        "ID≈0; UD≈E"
      ]
    ],
    "quiz": [
      [
        "În modelul de 0,7 V, E=5 V, R=1 kΩ. ID?",
        [
          "5 mA",
          "4,3 mA",
          "0,7 mA"
        ],
        1,
        "(5−0,7)/1000."
      ],
      [
        "Catodul diodei este:",
        [
          "Zona p",
          "Zona n",
          "Masa obligatoriu"
        ],
        1,
        "Catodul corespunde zonei n."
      ],
      [
        "În polarizare inversă sub străpungere, în model ideal:",
        [
          "Conduce perfect",
          "Este întreruptă",
          "Are mereu 0,7 V"
        ],
        1,
        "Curentul este zero în model."
      ]
    ]
  },
  {
    "n": "06",
    "title": "Redresoare monofazate",
    "sub": "Alternanțe · punte · filtrare",
    "source": "Fișa disciplinei; culegere cap.2 §1; aplicații didactice",
    "type": "rectifier",
    "steps": [
      [
        "Redresare monoalternanță",
        "Dioda ideală permite alternanța pozitivă pe sarcină și blochează alternanța negativă. Ieșirea este pulsatorie, nu DC perfect.",
        "uo(t)=max(0,ui(t))"
      ],
      [
        "Redresare dublă alternanță",
        "Puntea de patru diode utilizează ambele alternanțe; două diode conduc pe fiecare alternanță, iar curentul în sarcină păstrează același sens.",
        "uo≈max(0,|ui|−2VD)"
      ],
      [
        "Condensator de filtrare",
        "Condensatorul se încarcă în apropierea vârfului și se descarcă prin sarcină între vârfuri. Pentru ondulație mică, ΔU≈IL/(fripple·C). La punte fripple=2f.",
        "ΔU≈IL/(2fC)"
      ]
    ],
    "quiz": [
      [
        "La o punte alimentată cu 50 Hz, ondulația are:",
        [
          "25 Hz",
          "50 Hz",
          "100 Hz"
        ],
        2,
        "Sunt două vârfuri la fiecare perioadă."
      ],
      [
        "În puntea cu diode de siliciu, câte căderi directe?",
        [
          "Una",
          "Două",
          "Patru"
        ],
        1,
        "Conduc două diode simultan."
      ],
      [
        "Mărirea lui C reduce:",
        [
          "Ondulația",
          "Frecvența rețelei",
          "Amplitudinea sursei"
        ],
        0,
        "Condensatorul se descarcă mai puțin între vârfuri."
      ]
    ]
  },
  {
    "n": "07",
    "title": "Amplificatorul operațional",
    "sub": "Model ideal · diferență de intrare · saturație",
    "source": "BCE_2021CJ_04_a",
    "type": "opamp",
    "steps": [
      [
        "Simbol și intrări",
        "AO amplifică diferența dintre intrarea neinversoare (+) și intrarea inversoare (−). În buclă deschisă amplificarea este foarte mare.",
        "uo=AD·(u+−u−)"
      ],
      [
        "Saturație",
        "Tensiunea de ieșire nu poate depăși limitele impuse de alimentare. În modelul didactic limităm ieșirea la ±E; un AO real poate avea o excursie mai mică.",
        "uo=clip(AD·ud,−E,+E)"
      ],
      [
        "Reacție negativă",
        "În regim liniar cu reacție negativă și AO ideal, u+≈u−, iar curenții la intrări sunt zero. Egalitatea nu se aplică automat unui comparator în saturație.",
        "i+=i−=0; u+≈u− (regim liniar)"
      ]
    ],
    "quiz": [
      [
        "Fără reacție, u+>u− implică de obicei:",
        [
          "Saturație pozitivă",
          "Saturație negativă",
          "Ieșire zero"
        ],
        0,
        "AD foarte mare duce la limita pozitivă."
      ],
      [
        "În model ideal, curenții la intrări sunt:",
        [
          "Infiniți",
          "Zero",
          "Egali cu curentul sarcinii"
        ],
        1,
        "Impedanță de intrare infinită."
      ],
      [
        "Când folosești u+≈u−?",
        [
          "Oricând",
          "Doar la comparator",
          "În regim liniar cu reacție negativă"
        ],
        2,
        "Nu presupui scurtcircuit virtual în saturație."
      ]
    ]
  },
  {
    "n": "08",
    "title": "Circuite fundamentale cu amplificatoare operaționale",
    "sub": "Inversor · neinversor · sumator · comparator",
    "source": "BCE_2021CJ_04_a/b, 05_a; culegere cap.2 §4–5",
    "type": "gain",
    "steps": [
      [
        "Amplificator inversor",
        "Intrarea ajunge prin Rin la borna −, borna + este la masă. Cu reacție negativă, nodul inversor este la masă virtuală. Curentul prin Rin se continuă prin Rf.",
        "Av=−Rf/Rin; uo=−(Rf/Rin)ui"
      ],
      [
        "Amplificator neinversor",
        "Semnalul intră pe +. Divizorul Rf,Rg trimite o fracțiune din ieșire la −. Reacția negativă fixează amplificarea.",
        "Av=1+Rf/Rg"
      ],
      [
        "Sumator și integrator",
        "Sumatorul inversor adună curenții intrărilor. Integratorul ideal are C în reacție și R la intrare; derivatorul ideal inversează poziția.",
        "uo=−Rf·Σ(ui/Ri); uo(t)=uo(0)−∫ui dt/(RC)"
      ],
      [
        "Comparator",
        "Compară tensiunea de intrare cu referința. Reacția pozitivă poate crea două praguri (histerezis); nu confundăm comparatorul cu amplificatorul liniar.",
        "ui>Uref ⇒ uo≈+E (neinversor)"
      ]
    ],
    "quiz": [
      [
        "Rf=20 kΩ, Rin=5 kΩ, inversor. Av?",
        [
          "−4",
          "+4",
          "5"
        ],
        0,
        "−20/5=−4."
      ],
      [
        "Rf=20 kΩ, Rg=5 kΩ, neinversor. Av?",
        [
          "−4",
          "4",
          "5"
        ],
        2,
        "1+20/5=5."
      ],
      [
        "Ce creează comparatorul cu reacție pozitivă?",
        [
          "Histerezis",
          "Masă virtuală mereu",
          "Rezistență negativă obligatoriu"
        ],
        0,
        "Două praguri de comutare."
      ]
    ]
  },
  {
    "n": "09",
    "title": "Generatoare de semnal",
    "sub": "Astabil · semnale triunghiulare și dreptunghiulare",
    "source": "BCE_2021CJ_05_c/d",
    "type": "oscillator",
    "steps": [
      [
        "Cum apare oscilația",
        "Un astabil comută periodic fără semnal extern. La generatorul RC cu comparator Schmitt, condensatorul se încarcă și descarcă între două praguri.",
        "Vp=±β·Usat"
      ],
      [
        "Praguri și perioadă",
        "Pentru astabilul RC simetric, 0<β<1. Tensiunea condensatorului tinde exponențial spre nivelul ieșirii, dar comparatorul comută la prag.",
        "T=2RC ln((1+β)/(1−β))"
      ],
      [
        "Generator triunghiular",
        "Un integrator primește semnal dreptunghiular și produce rampă liniară. Comparatorul cu histerezis schimbă semnul rampei la prag. Perioada depinde de RC și de raportul prag/saturație.",
        "|du/dt|=Usat/(RC); T=4βRC (model integrator-Schmitt)"
      ]
    ],
    "quiz": [
      [
        "Ce componentă stabilește panta unui integrator?",
        [
          "RC",
          "Doar alimentarea",
          "Doar rezistența sarcinii"
        ],
        0,
        "Panta este −ui/(RC)."
      ],
      [
        "Ce se întâmplă la atingerea pragului Schmitt?",
        [
          "AO se oprește definitiv",
          "Ieșirea comută",
          "C devine rezistor"
        ],
        1,
        "Schimbarea nivelului inversează încărcarea."
      ],
      [
        "Mărirea lui C, cu restul fix, produce:",
        [
          "Perioadă mai mică",
          "Perioadă mai mare",
          "Perioadă identică"
        ],
        1,
        "T este proporțională cu C."
      ]
    ]
  },
  {
    "n": "10",
    "title": "Amplificatorul de instrumentație și circuite de condiționare",
    "sub": "Diferență de tensiune · mod comun · câștig",
    "source": "BCE_2021CJ_05_a/b",
    "type": "instrument",
    "steps": [
      [
        "Amplificare diferențială",
        "Amplificatorul diferențial amplifică diferența dintre două intrări, nu valoarea lor comună. Cu rapoarte de rezistențe potrivite, uo=k(u2−u1).",
        "ud=u2−u1; ucm=(u1+u2)/2"
      ],
      [
        "Amplificator de instrumentație",
        "Topologia clasică cu trei AO are impedanță mare de intrare și o etajare diferențială. În modelul simetric cu rezistoare R și rezistor de câștig RG, primul etaj are câștig 1+2R/RG.",
        "G=(1+2R/RG)·k"
      ],
      [
        "Condiționarea semnalului",
        "Un semnal mic de senzor poate fi amplificat, filtrat și deplasat la un nivel de referință. Verifică domeniul de intrare și saturația ieșirii.",
        "uo=Vref+G·ud (model ideal)"
      ]
    ],
    "quiz": [
      [
        "Dacă u1=u2, ieșirea diferențială ideală este:",
        [
          "Zero",
          "Suma",
          "Saturație pozitivă"
        ],
        0,
        "Diferența este zero."
      ],
      [
        "Ce caracteristică dorim la intrare?",
        [
          "Impedanță mică",
          "Impedanță mare",
          "Scurtcircuit"
        ],
        1,
        "Pentru a nu încărca senzorul."
      ],
      [
        "ud=10 mV, G=100. Ieșire ideală?",
        [
          "0,1 V",
          "1 V",
          "10 V"
        ],
        1,
        "0,01·100=1 V."
      ]
    ]
  },
  {
    "n": "11",
    "title": "Tranzistorul bipolar: principiu de funcționare, circuite de polarizare",
    "sub": "BJT · punct static · blocare și saturație",
    "source": "BCE_2021CJ_06; culegere cap.2 §3",
    "type": "bjt",
    "steps": [
      [
        "Bază, colector, emitor",
        "În regim activ direct, pentru un NPN, joncțiunea bază-emitor este direct polarizată și colector-bază invers polarizată. În modelul simplificat VBE≈0,7 V și IC≈βIB.",
        "IE=IB+IC; IC≈βIB"
      ],
      [
        "Polarizare cu rezistență de bază",
        "Pentru emitor la masă, VBB prin RB la bază și RC la VCC, IB≈(VBB−0,7)/RB. Apoi presupunem regim activ și verificăm VCE.",
        "VCE=VCC−RC·IC"
      ],
      [
        "Blocare și saturație",
        "Dacă VBB nu atinge pragul, presupunem blocare. Dacă IC cerut de βIB depășește ce permite RC, tranzistorul intră în saturație; în modelul folosit VCEsat=0,2 V.",
        "ICsat≈(VCC−0,2)/RC"
      ],
      [
        "Punctul static",
        "PSF este (IC,VCE) la polarizarea DC. La polarizarea cu divizor în bază, echivalezi divizorul prin Thévenin. Parametrii de semnal mic sunt calculați în jurul punctului static.",
        "IB≈(VTh−VBE)/(RTh+(β+1)RE)"
      ]
    ],
    "quiz": [
      [
        "β=100, IB=20 µA, în activ. IC?",
        [
          "2 mA",
          "20 mA",
          "0,2 mA"
        ],
        0,
        "100·20 µA=2 mA."
      ],
      [
        "VCC=10 V, RC=1 kΩ, IC=2 mA. VCE?",
        [
          "2 V",
          "8 V",
          "12 V"
        ],
        1,
        "10−2=8 V."
      ],
      [
        "În saturație, relația IC=βIB:",
        [
          "Rămâne mereu exactă",
          "Nu mai descrie corect curentul",
          "Devine IC=0"
        ],
        1,
        "Sarcina limitează IC."
      ]
    ]
  },
  {
    "n": "12",
    "title": "Tranzistorul cu efect de câmp",
    "sub": "MOSFET · JFET · regimuri de funcționare",
    "source": "Culegere cap.2 §3; completare didactică pentru modelul MOSFET",
    "type": "mosfet",
    "steps": [
      [
        "Principiul de comandă",
        "FET este comandat în principal prin tensiunea poartă-sursă. În MOSFET ideal poarta izolată nu consumă curent DC; JFET folosește o joncțiune polarizată invers.",
        "IG≈0; VGS=VG−VS"
      ],
      [
        "MOSFET cu canal n de îmbogățire",
        "Sub prag Vth, modelul ideal spune că tranzistorul este blocat. Peste prag, regimul depinde și de VDS. Definim K astfel încât în saturație ID=K(VGS−Vth)².",
        "Vov=VGS−Vth"
      ],
      [
        "Verificarea regimului",
        "Regiunea ohmică: 0≤VDS<Vov; ID=K(2VovVDS−VDS²). Saturație: VDS≥Vov; ID=K·Vov². Neglijăm modulația lungimii canalului.",
        "ID=0 dacă VGS≤Vth"
      ],
      [
        "Punct static",
        "În montajul cu RD și sursa la masă: VDS=VDD−RD·ID. Rezolvă ecuațiile și verifică domeniul modelului. Parametrul K diferă între convențiile din cărți; citește definiția din problemă.",
        "PSF=(ID,VDS)"
      ]
    ],
    "quiz": [
      [
        "Ce controlează în principal un MOSFET?",
        [
          "VGS",
          "Curentul de bază",
          "Frecvența"
        ],
        0,
        "Tensiunea poartă-sursă."
      ],
      [
        "VGS=1 V, Vth=2 V. Model ideal:",
        [
          "Saturație",
          "Blocat",
          "Regim activ BJT"
        ],
        1,
        "VGS este sub prag."
      ],
      [
        "Vov=2 V, VDS=3 V. Regim?",
        [
          "Ohmic",
          "Saturație",
          "Blocat"
        ],
        1,
        "VDS≥Vov."
      ]
    ]
  },
  {
    "n": "13",
    "title": "Surse stabilizate de tensiune",
    "sub": "Zener · rezistor de polarizare · sarcină",
    "source": "Culegere cap.2 §2; fișa disciplinei; aplicație didactică",
    "type": "zener",
    "steps": [
      [
        "Stabilizarea cu Zener",
        "Dioda Zener în invers menține aproximativ VZ atunci când curentul său este în domeniul necesar. R serie limitează curentul total.",
        "IR=(E−VZ)/R"
      ],
      [
        "Împărțirea curentului",
        "Curentul prin R se împarte în sarcină și Zener. IL=VZ/RL. Dacă IZ devine negativ în ipoteza de stabilizare, aceasta nu este posibilă.",
        "IZ=IR−IL"
      ],
      [
        "Verificarea puterii",
        "Puterea Zener PZ=VZ·IZ nu trebuie să depășească limita din problemă. În simulator presupunem IZmin=1 mA și PZmax=0,4 W; acestea sunt parametri didactici, nu universali.",
        "IZmax=PZmax/VZ"
      ],
      [
        "Surse liniare",
        "Un stabilizator serie folosește un element de reglare și reacție pentru a menține tensiunea. Diferența intrare-ieșire produce disipare; verifică domeniul de intrare, curentul și temperatura.",
        "Pdis≈(Uin−Uout)·IL"
      ]
    ],
    "quiz": [
      [
        "Dacă RL scade, IZ în stabilizare:",
        [
          "Crește",
          "Scade",
          "Nu se schimbă"
        ],
        1,
        "Mai mult curent trece prin sarcină."
      ],
      [
        "VZ=5 V, IZ=20 mA. PZ?",
        [
          "100 mW",
          "4 W",
          "25 mW"
        ],
        0,
        "5·0,02=0,1 W."
      ],
      [
        "Dacă IR=5 mA, IL=8 mA:",
        [
          "Stabilizare normală",
          "Zener nu poate menține VZ",
          "IZ=13 mA"
        ],
        1,
        "Ipoteza ar da IZ negativ."
      ]
    ]
  },
  {
    "n": "14",
    "title": "Amplificatoare de putere",
    "sub": "Clase A/B/AB · eficiență · sarcină",
    "source": "Fișa disciplinei §8.1; completare didactică (cursul exact neidentificat)",
    "type": "power",
    "steps": [
      [
        "Ce amplificăm?",
        "Etajul de putere furnizează energie sarcinii. Puterea utilă pentru o sinusoidă pe rezistor este Uef²/RL. Nu confunda câștigul de tensiune cu randamentul energetic.",
        "Pout=Uef²/RL=Up²/(2RL)"
      ],
      [
        "Clase de funcționare",
        "Clasa A conduce pe întreaga perioadă; clasa B pe aproximativ jumătate pentru fiecare dispozitiv; clasa AB reduce distorsiunea de trecere prin zero prin polarizare ușoară.",
        "A:360°; B:180°; AB: între 180° și 360°"
      ],
      [
        "Clasa B ideală",
        "În etajul complementar ideal cu alimentare ±E și sarcină rezistivă, pentru sinusoidă de amplitudine Up≤E, Pdc=2E·Ip/π, Pout=Up·Ip/2. Randamentul maxim teoretic este π/4≈78,5%.",
        "η=Pout/Pdc=πUp/(4E)"
      ],
      [
        "Limitări reale",
        "Când amplitudinea cerută depășește excursia de ieșire, semnalul se taie. Verifică puterea maximă, disiparea, impedanța sarcinii și temperatura.",
        "Pdis=Pdc−Pout"
      ]
    ],
    "quiz": [
      [
        "Up=4 V, RL=8 Ω. Putere sinusoidală?",
        [
          "1 W",
          "2 W",
          "4 W"
        ],
        0,
        "16/(2·8)=1 W."
      ],
      [
        "Randament maxim ideal clasa B?",
        [
          "50%",
          "78,5%",
          "100%"
        ],
        1,
        "π/4."
      ],
      [
        "Clasa AB reduce în primul rând:",
        [
          "Distorsiunea de trecere prin zero",
          "Frecvența intrării",
          "Rezistența sarcinii"
        ],
        0,
        "Polarizarea reduce zona moartă."
      ]
    ]
  }
];
