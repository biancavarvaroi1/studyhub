window.STARTER = [
  {
    "title": "PCLP · Programare în C",
    "color": "#7667d9",
    "items": [
      [
        "lesson",
        "01 · Structura unui program",
        "Material introductiv general, nu curs oficial UTCN.\n#include <stdio.h>\nint main(void) {\n    printf(\"Salut!\\n\");\n    return 0;\n}\nmain este punctul de intrare; printf afișează; return 0 semnalează succesul."
      ],
      [
        "lesson",
        "02 · Variabile și citire",
        "int n; scanf(\"%d\", &n);\nint stochează numere întregi. double stochează numere reale cu precizie dublă. char stochează un caracter. &n oferă adresa la care scanf scrie valoarea. Verifică dacă scanf returnează 1."
      ],
      [
        "lesson",
        "03 · Condiții și bucle",
        "if (n%2==0) verifică paritatea. for repetă un număr de pași; while repetă cât timp condiția este adevărată.\nExemplu: for(int i=1;i<=5;i++) printf(\"%d \",i); afișează 1 2 3 4 5."
      ],
      [
        "lesson",
        "04 · Pointeri",
        "int x=7;\nint *p=&x;\n*p=12;\n\np ─────► x (12)\n\n&x obține adresa. *p accesează obiectul indicat de p. Nu dereferenția pointeri neinițializați sau NULL."
      ],
      [
        "lesson",
        "05 · Vectori și funcții",
        "int v[3]={10,20,30};\nIndicii valizi sunt 0,1,2. Când transmiți un vector la o funcție, transmite și lungimea lui. Exemplu de funcție: int suma(int a,int b){return a+b;}"
      ],
      [
        "lesson",
        "06 · Șiruri și memorie",
        "Un șir C este o secvență de caractere terminată prin '\\0'. char s[6]=\"Salut\"; ocupă 6 caractere. strlen(s) returnează 5. malloc poate aloca memorie dinamic; verifică rezultatul și eliberează memoria cu free."
      ],
      [
        "flashcard",
        "Care este rolul lui main?",
        "",
        "Punctul de intrare al programului."
      ],
      [
        "flashcard",
        "Ce înseamnă &x?",
        "",
        "Adresa obiectului x."
      ],
      [
        "flashcard",
        "Ce înseamnă *p într-o expresie?",
        "",
        "Accesarea obiectului indicat de pointerul valid p."
      ],
      [
        "quiz",
        "Ce afișează printf(\"%d\",17%5)?",
        "",
        "2, restul împărțirii întregi."
      ],
      [
        "quiz",
        "Ce valoare va avea x?",
        "int x=4; int *p=&x; *p=9;",
        "9."
      ],
      [
        "quiz",
        "Ce afișează printf(\"%d\",7/2)?",
        "",
        "3; împărțire între întregi."
      ],
      [
        "quiz",
        "Care sunt indicii valizi?",
        "int v[5];",
        "0, 1, 2, 3, 4."
      ],
      [
        "flashcard",
        "Cu ce se termină un șir C?",
        "",
        "Caracterul nul '\\0'."
      ],
      [
        "flashcard",
        "Ce face free(p)?",
        "",
        "Eliberează memoria alocată dinamic, dacă p este un pointer valid pentru free."
      ],
      [
        "quiz",
        "Ce afișează bucla?",
        "for(int i=0;i<3;i++) printf(\"%d \",i);",
        "0 1 2"
      ],
      [
        "task",
        "Exersează pointerii",
        "Scrie un program care schimbă două valori folosind adresele lor. Testează și notează greșelile."
      ]
    ]
  },
  {
    "title": "CEL · Circuite electrice",
    "color": "#d878a0",
    "items": [
      [
        "lesson",
        "01 · Tensiune, curent, rezistență",
        "Material introductiv general, nu curs oficial UTCN.\nU = tensiunea (V), I = curentul (A), R = rezistența (Ω).\nPentru un rezistor ohmic: U = R × I. Exemplu: 9 V / 3 Ω = 3 A."
      ],
      [
        "lesson",
        "02 · Scara prefixelor",
        "M mega 10⁶\nk kilo 10³\nunitate 10⁰\nm mili 10⁻³\nµ micro 10⁻⁶\nn nano 10⁻⁹\np pico 10⁻¹²\nExemplu: 8 mA = 0,008 A; 2,2 kΩ = 2200 Ω."
      ],
      [
        "lesson",
        "03 · Serie și paralel",
        "Serie: același curent dacă nu există ramificații între rezistoare. R_eq = R1+R2.\nParalel: aceleași două noduri, aceeași tensiune. 1/R_eq = 1/R1+1/R2.\n6 Ω și 3 Ω în paralel → 2 Ω."
      ],
      [
        "lesson",
        "04 · Legile lui Kirchhoff",
        "KCL: suma algebrică a curenților într-un nod este zero. KVL: suma algebrică a tensiunilor pe un contur închis este zero. Alege sensurile de referință consecvent."
      ],
      [
        "lesson",
        "05 · Thévenin",
        "Deconectează sarcina între A și B. Calculează U_AB în gol. Anulează sursele independente: tensiune ideală → scurtcircuit; curent ideal → circuit deschis. Calculează R_Th văzută din A și B. Dacă există surse dependente, păstrează-le active și folosește o sursă de test. Reconectează sarcina la U_Th în serie cu R_Th."
      ],
      [
        "flashcard",
        "Care este unitatea rezistenței?",
        "",
        "Ohm (Ω)."
      ],
      [
        "flashcard",
        "Ce înseamnă prefixul mili?",
        "",
        "10⁻³."
      ],
      [
        "quiz",
        "Transformă 470 µA în A.",
        "",
        "0,000470 A."
      ],
      [
        "quiz",
        "Transformă 3,3 kΩ în Ω.",
        "",
        "3300 Ω."
      ],
      [
        "quiz",
        "Ce tensiune apare pe 2 kΩ la 3 mA?",
        "",
        "6 V."
      ],
      [
        "quiz",
        "R1=6 Ω și R2=3 Ω în paralel. R_eq?",
        "",
        "2 Ω."
      ],
      [
        "quiz",
        "R1=4 Ω și R2=5 Ω în serie. R_eq?",
        "",
        "9 Ω."
      ],
      [
        "flashcard",
        "Ce este tensiunea Thévenin?",
        "",
        "Tensiunea în gol între bornele considerate."
      ],
      [
        "flashcard",
        "Cum anulezi o sursă ideală de tensiune independentă?",
        "",
        "Prin scurtcircuit."
      ],
      [
        "flashcard",
        "Cum anulezi o sursă ideală de curent independentă?",
        "",
        "Prin circuit deschis."
      ],
      [
        "quiz",
        "Intră 8 mA într-un nod. Ies 3 mA și I. Cât este I?",
        "",
        "5 mA, conform legii curenților lui Kirchhoff."
      ],
      [
        "task",
        "Rezolvă un circuit Thévenin",
        "Desenează circuitul, identifică bornele, calculează U_Th și R_Th, apoi verifică rezultatul."
      ]
    ]
  }
];
