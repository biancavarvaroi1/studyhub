window.PCLP_STUDIO=[
  {
    "n": "01",
    "title": "Gândește ca un programator",
    "sub": "Algoritmi · memorie · reprezentarea numerelor",
    "source": "Curs 1 — organizarea calculatorului, RAM, memorarea informației, limbaje",
    "type": "binary",
    "steps": [
      [
        "De la problemă la algoritm",
        "Calculatorul nu ghicește ce vrei. El execută instrucțiuni precise. Scrie mai întâi pașii, apoi transpune-i în C.",
        "intrare → prelucrare → ieșire"
      ],
      [
        "Memoria este o colecție de celule",
        "Un bit are două valori posibile. Un octet are 8 biți. Un obiect din memorie poate ocupa mai mulți octeți.",
        "[ 0 ][ 0 ][ 0 ][ 0 ][ 1 ][ 0 ][ 1 ][ 1 ]"
      ],
      [
        "Cum interpretezi biții",
        "În binar, fiecare poziție are o pondere: 1, 2, 4, 8… Exemplu: 1011 = 8+2+1 = 11.",
        "1011₂ = 11₁₀"
      ]
    ],
    "quiz": [
      [
        "Ce este algoritmul?",
        [
          "O secvență finită de pași pentru rezolvarea unei probleme",
          "Un tip de memorie",
          "Un limbaj mașină"
        ],
        0,
        "Algoritmul descrie metoda, independent de limbaj."
      ],
      [
        "Câți biți are un octet?",
        [
          "4",
          "8",
          "16"
        ],
        1,
        "Un octet are 8 biți."
      ],
      [
        "Cât valorează 1101₂?",
        [
          "11",
          "12",
          "13"
        ],
        2,
        "8+4+1=13."
      ]
    ]
  },
  {
    "n": "02",
    "title": "Primul program în C",
    "sub": "Intrări · variabile · scanf și printf",
    "source": "Curs 2 — etapele rezolvării, program C simplu, tipuri de date",
    "type": "io",
    "steps": [
      [
        "Ce face programul?",
        "Definește întâi ce citești, ce calculezi și ce afișezi. Aici citim doi întregi și calculăm suma.",
        "int a, b;\nscanf(\"%d%d\", &a, &b);"
      ],
      [
        "Tipul și adresa",
        "int reprezintă un tip întreg. &a este adresa obiectului a; scanf are nevoie de ea pentru a scrie rezultatul citirii.",
        "int a = 4;\nint b = 7;"
      ],
      [
        "Rezultatul",
        "printf afișează o valoare, folosind specificatorul potrivit. Într-un program real verificăm și rezultatul lui scanf.",
        "printf(\"%d\", a+b);"
      ]
    ],
    "quiz": [
      [
        "Ce specificator folosești cu scanf pentru double?",
        [
          "%d",
          "%lf",
          "%c"
        ],
        1,
        "scanf cu %lf primește un double*."
      ],
      [
        "Ce returnează scanf dacă două conversii reușesc?",
        [
          "0",
          "1",
          "2"
        ],
        2,
        "Numărul conversiilor reușite este 2."
      ],
      [
        "De ce apare &a în scanf?",
        [
          "Pentru a transmite adresa unde se scrie valoarea",
          "Pentru a aduna a",
          "Pentru a afișa a"
        ],
        0,
        "Funcția primește adresa obiectului."
      ]
    ]
  },
  {
    "n": "03",
    "title": "Decizii și expresii",
    "sub": "Operatori · tablouri · if și while",
    "source": "Curs 3 — constante, variabile, expresii, tablouri, instrucțiuni",
    "type": "decision",
    "steps": [
      [
        "Atribuire sau comparație?",
        "= modifică valoarea. == testează egalitatea. Condiția din if este considerată adevărată când are valoare nenulă.",
        "int n = 7;\nif (n % 2 == 0) { /* par */ }"
      ],
      [
        "Restul împărțirii",
        "Operatorul % calculează restul pentru operanzi întregi. Dacă restul la 2 este zero, numărul este par.",
        "7 % 2 == 1"
      ],
      [
        "Alege ramura",
        "if execută ramura adevărată, else pe cea falsă. Schimbă valoarea lui n în simulator și urmărește ramura.",
        "if(n%2==0) puts(\"par\");\nelse puts(\"impar\");"
      ]
    ],
    "quiz": [
      [
        "Cât este 7/2 în C dacă operanzii sunt întregi?",
        [
          "3",
          "3.5",
          "4"
        ],
        0,
        "Împărțirea între întregi trunchiază spre zero."
      ],
      [
        "Care este ultimul indice valid pentru int v[4]?",
        [
          "4",
          "3",
          "5"
        ],
        1,
        "Indicii încep de la zero: 0,1,2,3."
      ],
      [
        "Ce face while dacă testul inițial este fals?",
        [
          "Execută o dată",
          "Execută infinit",
          "Nu execută corpul"
        ],
        2,
        "while are test inițial."
      ]
    ]
  },
  {
    "n": "04",
    "title": "Bucle și funcții",
    "sub": "Urmărește execuția unei bucle",
    "source": "Curs 4 — for, do-while, break, continue, funcții",
    "type": "loop",
    "steps": [
      [
        "Inițializarea",
        "În for, inițializarea se execută o singură dată. În exemplul nostru s este suma acumulată.",
        "int s = 0;\nfor(int i=1; i<=n; i++)"
      ],
      [
        "Corpul buclei",
        "La fiecare iterație, adunăm i la s. Apoi i crește și condiția este testată din nou.",
        "s += i;"
      ],
      [
        "Funcțiile izolează subprobleme",
        "Poți extrage calculul într-o funcție care primește n și returnează suma. Argumentele sunt transmise prin valoare.",
        "int suma(int n) { /* calcul */ return s; }"
      ]
    ],
    "quiz": [
      [
        "Ce se execută o singură dată la începutul unui for?",
        [
          "Actualizarea",
          "Inițializarea",
          "Corpul"
        ],
        1,
        "Inițializarea precedă primul test."
      ],
      [
        "Ce face continue?",
        [
          "Oprește programul",
          "Părăsește bucla",
          "Trece la următoarea iterație"
        ],
        2,
        "Sare peste restul corpului iterației curente."
      ],
      [
        "Cât este suma 1+2+3+4?",
        [
          "10",
          "9",
          "16"
        ],
        0,
        "Suma acumulată este 10."
      ]
    ]
  },
  {
    "n": "05",
    "title": "Pointeri fără mister",
    "sub": "Adresă · dereferențiere · modificare prin pointer",
    "source": "Curs 5 — adresa variabilei și pointeri; curs5/functii_si_pointeri.c",
    "type": "pointer",
    "steps": [
      [
        "O variabilă ocupă memorie",
        "Imaginează-ți o cutie numită x, cu o adresă și o valoare. Adresele din desen sunt illustrative, nu adrese reale.",
        "int x = 7;\n&x  // adresa lui x"
      ],
      [
        "Pointerul reține o adresă",
        "Declarația int *p spune că p poate indica un int. Atribuirea &x înseamnă că p va indica obiectul x.",
        "int *p = &x;\np ─────► x"
      ],
      [
        "Accesează obiectul indicat",
        "*p desemnează obiectul x. Dacă scrii *p=12, modifici x; p continuă să conțină aceeași adresă.",
        "*p = 12;\nprintf(\"%d\", x);"
      ],
      [
        "Legătura cu exemplul din curs",
        "În functii_si_pointeri.c, main transmite &avg către media; parametrul pavg indică avg. Scrierea prin *pavg modifică avg. Exemplul presupune n>0.",
        "void media(const float a[], int n, float *pavg) {\n  *pavg=0;\n  for(int i=0;i<n;i++) *pavg+=a[i];\n  *pavg/=n;\n}"
      ]
    ],
    "quiz": [
      [
        "Ce conține p după int *p=&x?",
        [
          "Valoarea lui x",
          "Adresa lui x",
          "Tipul lui x"
        ],
        1,
        "Pointerul stochează adresa obiectului."
      ],
      [
        "int x=4; int *p=&x; *p=9; Cât este x?",
        [
          "4",
          "O adresă",
          "9"
        ],
        2,
        "Dereferențierea permite modificarea obiectului indicat."
      ],
      [
        "Cum transmiți avg pentru a fi modificat prin float*?",
        [
          "&avg",
          "avg",
          "*avg"
        ],
        0,
        "Transmiți adresa lui avg."
      ],
      [
        "Poți dereferenția un pointer neinițializat?",
        [
          "Da",
          "Nu",
          "Doar dacă tipul este int*"
        ],
        1,
        "Nu indică în mod garantat un obiect valid."
      ]
    ]
  },
  {
    "n": "06",
    "title": "Matrici și structuri",
    "sub": "Memorie liniară · acces la elemente",
    "source": "Curs 6 — pointeri și matrici; curs6/pointeri/pointeri si matrici/4main.c (reprezentare liniară)",
    "type": "matrix",
    "steps": [
      [
        "O matrice are linii și coloane",
        "Pentru o reprezentare într-un vector unic, elementele sunt stocate în ordinea liniilor. Exemplul are 3 linii și 4 coloane.",
        "a[i*n+j]  // n = nr. coloane"
      ],
      [
        "Calculează indicele",
        "Pentru linia i, sari peste i linii a câte n elemente, apoi adaugă j.",
        "i=1, j=2, n=4\nindice=1*4+2=6"
      ],
      [
        "Structurile grupează câmpuri",
        "Cursul continuă cu structuri, de exemplu un număr complex are partea reală și imaginară. Accesăm câmpurile cu . sau prin pointer cu ->.",
        "typedef struct {float re, im;} Complex;\nComplex z={2,3};"
      ]
    ],
    "quiz": [
      [
        "Într-o matrice liniară cu 4 coloane, ce indice are (2,1)?",
        [
          "6",
          "9",
          "12"
        ],
        1,
        "2*4+1=9."
      ],
      [
        "Cum accesezi câmpul re prin Complex *p?",
        [
          "p.re",
          "p::re",
          "p->re"
        ],
        2,
        "p->re echivalează cu (*p).re."
      ],
      [
        "Este int** identic cu int (*)[4]?",
        [
          "Nu",
          "Da",
          "Numai dacă are 4 coloane"
        ],
        0,
        "Tipurile și reprezentarea sunt diferite."
      ]
    ]
  },
  {
    "n": "07",
    "title": "Liste și fișiere",
    "sub": "Noduri · legături · operații",
    "source": "Curs 7 — listă simplu înlănțuită, union, enum, câmpuri de biți și fișiere",
    "type": "list",
    "steps": [
      [
        "Un nod are două părți",
        "Un nod de listă conține datele și adresa următorului nod. Pointerul prim indică începutul listei.",
        "typedef struct Nod {\n int info;\n struct Nod *next;\n} Nod;"
      ],
      [
        "Inserarea la început",
        "Nodul nou trebuie să indice fostul prim nod. Abia apoi actualizezi prim.",
        "nou->next=prim;\nprim=nou;"
      ],
      [
        "Ștergerea începutului",
        "Salvezi vechiul prim nod, actualizezi legătura, apoi eliberezi nodul. Verifică dacă lista este nevidă.",
        "Nod *vechi=prim;\nprim=prim->next;\nfree(vechi);"
      ]
    ],
    "quiz": [
      [
        "Ce păstrează next în ultimul nod?",
        [
          "Adresa lui prim",
          "NULL",
          "Valoarea nodului"
        ],
        1,
        "NULL marchează sfârșitul."
      ],
      [
        "Ce instrucțiune trebuie să precede prim=nou?",
        [
          "free(prim)",
          "nou->next=prim",
          "nou=NULL"
        ],
        1,
        "Păstrează legătura către lista veche."
      ],
      [
        "Ce face fopen în modul w pentru un fișier existent?",
        [
          "Îl trunchiază",
          "Îl citește",
          "Îl lasă neschimbat"
        ],
        0,
        "Modul w deschide pentru scriere și trunchiază."
      ]
    ]
  },
  {
    "n": "08",
    "title": "Fișiere și module",
    "sub": "Citire · poziție · variabile statice",
    "source": "Curs 8 — articole, funcții de nivel înalt, programare modulară; Curs 9 — clase de memorie",
    "type": "file",
    "steps": [
      [
        "Fișierul este un flux",
        "fopen deschide un flux. Verifică dacă rezultatul este NULL, apoi citește și închide fluxul.",
        "FILE *f=fopen(\"date.txt\",\"r\");\nif(f==NULL) return 1;"
      ],
      [
        "Citește până când nu mai reușești",
        "fscanf întoarce numărul conversiilor reușite. Verificăm rezultatul, nu folosim !feof ca test principal.",
        "while(fscanf(f,\"%d\",&x)==1)\n    printf(\"%d \",x);"
      ],
      [
        "Separă interfața de implementare",
        "În programarea modulară pui declarațiile în .h, implementarea în .c și apelurile în main.c. Compilează și leagă sursele necesare.",
        "#include \"modul.h\""
      ]
    ],
    "quiz": [
      [
        "Ce returnează fread?",
        [
          "Numărul de elemente citite complet",
          "Adresa fișierului",
          "Numărul total de linii"
        ],
        0,
        "fread raportează articolele citite."
      ],
      [
        "Ce funcție află poziția într-un fișier?",
        [
          "fclose",
          "ftell",
          "fputs"
        ],
        1,
        "ftell interoghează indicatorul de poziție."
      ],
      [
        "Unde pui prototipurile unei interfețe modulare?",
        [
          "În executabil",
          "În fișierul binar",
          "În antetul .h"
        ],
        2,
        "Antetul definește interfața."
      ]
    ]
  },
  {
    "n": "09",
    "title": "Șiruri și biblioteca C",
    "sub": "Lungime · terminator · sortare",
    "source": "Curs 9 — funcții pentru caractere, șiruri și alte funcții din bibliotecă",
    "type": "string",
    "steps": [
      [
        "Un șir este terminat cu zero",
        "Un șir C este o secvență de caractere încheiată cu caracterul nul. Terminatorul ocupă o poziție dar nu este inclus în lungimea strlen.",
        "char s[]=\"Salut\";\nstrlen(s)  // 5"
      ],
      [
        "Compară conținutul, nu adresele",
        "strcmp întoarce zero când șirurile sunt egale, o valoare negativă sau pozitivă când diferă lexicografic.",
        "strcmp(\"ana\",\"ana\") == 0"
      ],
      [
        "Sortarea prin comparator",
        "qsort primește adresa tabloului, numărul elementelor, dimensiunea unui element și un comparator. bsearch necesită tablou sortat.",
        "qsort(v,n,sizeof v[0],cmp);"
      ]
    ],
    "quiz": [
      [
        "Ce returnează strlen(\"ABC\")?",
        [
          "4",
          "3",
          "2"
        ],
        1,
        "Terminatorul nul nu intră în lungime."
      ],
      [
        "Ce returnează strcmp pentru două șiruri egale?",
        [
          "0",
          "1",
          "NULL"
        ],
        0,
        "Zero indică egalitatea."
      ],
      [
        "Ce condiție trebuie să respecte tabloul folosit cu bsearch?",
        [
          "Să fie neordonat",
          "Să aibă 10 elemente",
          "Să fie sortat conform comparatorului"
        ],
        2,
        "Căutarea binară se bazează pe ordine."
      ]
    ]
  }
];
