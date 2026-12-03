/* ==========================================================================
   data.js — AICI SE AFLĂ TOT CONȚINUTUL SITE-ULUI

   Mai simplu: intră pe tudormirca.com/admin, unde schimbi tot conținutul
   din formulare și încarci fișiere, fără să umbli în cod. După prima
   publicare din admin, site-ul folosește conținutul de acolo, iar acest
   fișier rămâne doar ca punct de pornire (sau copie de siguranță).

   Dacă preferi totuși să editezi aici: schimbi valorile de mai jos,
   salvezi fișierul și urci din nou site-ul.

   Reguli simple:
   - Textele stau între ghilimele: "așa". Fiecare element se termină cu virgulă.
   - Un câmp lăsat gol ("") nu apare pe site: nici text, nici link.
   - Pe site apar automat: numărul de creații, lista de categorii, culorile
     categoriilor și timecode-urile IN/OUT. Pe acestea nu le scrii.
   - Secțiunile noi (parcurs, cursuri, platforme) apar pe site și dacă ai
     publicat deja din admin: ce lipsește de acolo se ia din acest fișier.
   ========================================================================== */

const DATE = {
  /* ------------------------------------------------------------------------
     TIMECODE — cadre pe secundă folosite la calculul timecode-urilor.
     Timecode-urile au formatul ore:minute:secunde:cadre, ex: 00:02:14:08
     ------------------------------------------------------------------------ */
  fps: 25,

  /* ------------------------------------------------------------------------
     CULORILE CATEGORIILOR — prima categorie găsită în creații primește prima
     culoare, a doua categorie pe a doua și așa mai departe.
     ------------------------------------------------------------------------ */
  culoriCategorii: ["#38bdf8", "#a78bfa", "#34d399", "#f472b6", "#facc15", "#60a5fa", "#fb7185", "#a3e635"],

  /* ------------------------------------------------------------------------
     PROFIL — cine ești
     ------------------------------------------------------------------------ */
  profil: {
    nume: "Tudor Mirca",
    initiale: "TM", // apar în pătratul din stânga sus
    rol: "", // ex: "Video editor", "Designer", "Developer"
    aniExperienta: "", // pune doar numărul, ex: 5
    varsta: 20, // doar numărul; apare în fișa din studio ca „20 de ani”
    avatar: "assets/tudor.jpg", // înlocuiește cu poza ta, ex: "assets/tudor.jpg"
    descriereScurta: "Keep moving. Munca de azi construiește încrederea de mâine.",

    // Ecranul mare de sus. Pune o imagine 16:9, ex: un cadru din showreel.
    showreel: {
      imagine: "assets/showreel.svg",
      alt: "Cadru abstract cu lumină portocalie pe fundal albastru închis",

      // Opțional: un fișier video, ex: "assets/showreel.mp4". Apare butonul
      // „Redă showreel”, iar imaginea de mai sus se vede până la pornire.
      // Ține fișierul mic (sub 25 MB), altfel site-ul se încarcă greu.
      video: "",
    },

    // Blocul „Despre mine”: fiecare rând apare ca o subtitrare separată.
    despre: ["Salut, sunt Tudor."],

    acumLucrezLa: "", // apare în footer

    // Pune fișierul în assets/ și scrie aici calea, ex: "assets/cv-tudor.pdf"
    cv: "",
  },

  /* ------------------------------------------------------------------------
     LINKURI — adrese complete, ex: "https://github.com/numele-tau"
     La email scrii doar adresa, ex: "nume@exemplu.ro"
     ------------------------------------------------------------------------ */
  linkuri: {
    // Un link gol nu apare pe site. Completează-l când vrei să apară.
    instagram: "",
    youtube: "",
    github: "",
    email: "",
  },

  /* ------------------------------------------------------------------------
     CONTACT — textele din footer
     ------------------------------------------------------------------------ */
  contact: {
    titlu: "Hai să lucrăm împreună",
    text: "Ai un proiect de video, design sau web? Scrie-mi și găsim împreună forma potrivită.",
  },

  /* ------------------------------------------------------------------------
     SECVENȚA DIN STUDIO — clipurile care rulează pe monitorul de sus, în
     ordinea de pe timeline. Fiecare clip pornește când ajunge capul de redare.
       eticheta  numele de pe timeline, ex: "Acasă"
       media     clip video scurt (.mp4) sau GIF, din assets/ sau din admin
       secunde   cât stă clipul pe timeline; dacă e mai lung decât fișierul,
                 clipul se reia (ex: 4.8 = de două ori un clip de 2.4 s)
     Clipurile se văd la mărimea lor naturală, centrate, ca să nu se strice
     calitatea. Fără secvență, timeline-ul arată creațiile.
     ------------------------------------------------------------------------ */
  secventa: [
    { eticheta: "Acasă", media: "assets/studio/trezire.mp4", secunde: 5.87 },
    { eticheta: "Pe drum", media: "assets/studio/drum-spre-universitate.mp4", secunde: 4.1 },
    { eticheta: "Universitate", media: "assets/studio/lucru.mp4", secunde: 4.8 },
    { eticheta: "Pe drum", media: "assets/studio/drum-spre-casa.mp4", secunde: 4.1 },
    { eticheta: "Acasă", media: "assets/studio/lucru.mp4", secunde: 4.8 },
    { eticheta: "Acasă", media: "assets/studio/culcare.mp4", secunde: 5.87 },
  ],

  /* ------------------------------------------------------------------------
     CREAȚII DE ALE MELE — imaginile din portofoliu, în ordinea de aici
     (în cod lista se numește tot „proiecte”, ca să nu se piardă nimic din admin)

     Ca să adaugi o creație: copiază un bloc { ... } întreg, lipește-l unde
     vrei să apară în listă și schimbă valorile.

     Câmpuri:
       titlu      numele creației
       categorie  ex: "Fotografie", "Design", "Video" (o categorie nouă
                  primește automat filtru și culoare)
       taguri     cuvinte-cheie; folosește aceleași nume ca la skills, ca un
                  click pe un skill să găsească creațiile legate de el
       data       ex: "Mar 2025"
       imagine    calea către imagine, din assets/ sau încărcată din admin
       alt        descrierea imaginii, pentru cititoarele de ecran
       descriere  textul afișat când deschizi creația
       linkuri    opțional: butoane, ex: spre Instagram sau Behance
       durata     opțional, doar la video: timecode-ul, ex: 00:02:14:08

     Titlurile și categoriile de mai jos sunt doar exemple: schimbă-le cu ale tale.
     ------------------------------------------------------------------------ */
  proiecte: [
    {
      titlu: "16 Zile. 16 Voci.",
      categorie: "Design",
      taguri: ["Graphic Design", "Content Creation"],
      data: "Nov 2026",
      imagine: "16voci16zile/img/og.jpg",
      alt: "Bannerul expoziției 16 Zile. 16 Voci.: titlul mare pe alb și trei portrete alb-negru",
      descriere: "Bannerul expoziției de fotografie „16 Zile. 16 Voci.”, din campania națională de 16 zile de activism împotriva violenței în bază de gen.",
      linkuri: [
        {
          text: "Deschide în Figma",
          url: "https://www.figma.com/design/HKoJRNqQZ0h4Sj5lxjvmJm/16-Zile.-16-Voci.-%E2%80%94-banner?node-id=0-1",
        },
      ],
    },
    {
      titlu: "Evadarea · paletă cromatică",
      categorie: "Design",
      taguri: ["Graphic Design", "Color Grading"],
      data: "2026",
      imagine: "assets/proiect-evadarea.svg",
      alt: "Copertă cu titlul Evadarea și cele șase culori ale paletei, de la bleumarin la portocaliu",
      descriere: "Laborator 6. Afișul „Evadarea”, construit pe o paletă cromatică proprie de șase culori: bleumarin, albastru și portocaliul focului.",
      linkuri: [
        {
          text: "Deschide în Figma",
          url: "https://www.figma.com/design/G2PJyOSt7ObDK4MT4hlug9/Laborator-6-%E2%80%93-Palet%C4%83-cromatic%C4%83-%E2%80%93-Evadarea?node-id=0-1",
        },
      ],
    },
    {
      titlu: "Bicicleta roșie: un an în oraș",
      categorie: "Design",
      taguri: ["Web Design", "UI/UX Design"],
      data: "2026",
      imagine: "assets/proiect-bicicleta.svg",
      alt: "Copertă cu titlul Bicicleta roșie: un an în oraș, pe fundal crem",
      descriere: "Laborator 14. Machetă de pagină pentru povestea „Bicicleta roșie: un an în oraș”: text și ilustrații așezate într-o singură pagină lungă.",
      linkuri: [
        {
          text: "Deschide în Figma",
          url: "https://www.figma.com/design/j7hQ7CXQPTOdIhcJu9mjya/Untitled",
        },
      ],
    },
  ],

  /* ------------------------------------------------------------------------
     SKILLS — fiecare primește automat un card.
     Click pe card = arată proiectele care au acel skill în „taguri”.
     ------------------------------------------------------------------------ */
  skills: [
    { nume: "AI-Powered Workflows", detaliu: "Folosesc AI ca să lucrez mai repede, de la idee la rezultat." },
    { nume: "Video Editing", detaliu: "Montaj cu ritm, de la clipuri scurte la povești întregi." },
    { nume: "Web Design", detaliu: "Pagini clare, care arată bine și se citesc ușor." },
    { nume: "Graphic Design", detaliu: "Afișe, bannere și postări cu o idee limpede." },
    { nume: "Color Grading", detaliu: "Culori care dau fiecărui cadru atmosfera potrivită." },
    { nume: "Sound Design", detaliu: "Sunetul care face imaginea să prindă viață." },
    { nume: "Content Creation", detaliu: "Conținut pentru rețele, gândit pentru publicul lui." },
    { nume: "Responsive Design", detaliu: "Interfețe care funcționează pe orice ecran." },
    { nume: "UI/UX Design", detaliu: "Ecrane gândite pentru oamenii care le folosesc." },
    { nume: "3D Modeling", detaliu: "Modele și scene 3D în Blender." },
  ],

  /* ------------------------------------------------------------------------
     PARCURS — unde ai învățat / înveți și organizațiile din care faci parte.
     Apar pe o linie de timp, în ordinea de aici (cel mai recent sus).

     Câmpuri:
       tip         ex: "Universitate", "Colegiu", "Organizație"
       nume        numele complet al instituției sau organizației
       oras        orașul
       perioada    ex: "2022 – 2026" sau "2026 – prezent"
       detalii     facultate, specialitate, rol, departament…
       descriere   1–2 propoziții
       puncte      opțional: realizări sau ce faci acolo, câte una pe rând
       softSkills  opțional: listă scurtă
       hardSkills  opțional: listă scurtă
       link        opțional: site-ul instituției
     ------------------------------------------------------------------------ */
  parcurs: [
    {
      tip: "Organizație",
      nume: "AIESEC Chișinău",
      oras: "Chișinău",
      perioada: "nov. 2026 – prezent",
      detalii: "Membru · Departamentul Marketing & PR",
      descriere:
        "Organizație internațională condusă de tineri, care dezvoltă leadership prin voluntariat, stagii și schimburi în alte țări. Am intrat în echipă pe 19 noiembrie 2026.",
      puncte: [
        "Creez strategia de conținut pentru canalele AIESEC Chișinău",
        "Urmăresc rezultatele postărilor și trag concluzii din cifre (analytics)",
      ],
      hardSkills: ["Content strategy", "Analytics"],
      link: "https://aiesec.org",
    },
    {
      tip: "Universitate",
      nume: "Universitatea de Stat din Moldova",
      oras: "Chișinău",
      perioada: "2026 – prezent",
      detalii: "Facultatea de Jurnalism și Științe ale Comunicării · Producție multimedia · Licență",
      descriere:
        "Studiez producția multimedia: o specialitate nouă, lansată de USM în 2022, care leagă jurnalismul de video, foto, sunet și design pentru media digitală.",
      puncte: ["Administratorul paginii de Instagram a Facultății de Jurnalism și Științe ale Comunicării (FJȘC)"],
      link: "https://usm.md",
    },
    {
      tip: "Colegiu",
      nume: "Centrul de Excelență în Informatică și Tehnologii Informaționale (CEITI)",
      oras: "Chișinău",
      perioada: "2022 – 2026",
      detalii: "Dezvoltarea și administrarea aplicațiilor web",
      descriere:
        "Patru ani de formare în dezvoltare web: de la structura și aspectul paginilor până la programare pe server, baze de date și administrarea serverelor.",
      softSkills: ["Comunicare", "Lucru în echipă", "Managementul proiectelor", "Organizarea timpului", "Rezolvarea problemelor"],
      hardSkills: [
        "HTML și CSS",
        "JavaScript",
        "PHP",
        "Framework-uri MVC",
        "Baze de date MySQL",
        "Administrarea serverelor web",
        "Testarea aplicațiilor web",
        "Animații web",
      ],
      link: "https://ceiti.md",
    },
  ],

  /* ------------------------------------------------------------------------
     CURSURI ȘI CERTIFICATE
       nume, organizator, data, ore (opțional), descriere,
       imagine (poza certificatului), alt, link (opțional)
     ------------------------------------------------------------------------ */
  cursuri: [
    {
      nume: "Etica și integritatea academică",
      organizator: "Ministerul Educației și Cercetării · platforma Integritate Academică",
      data: "2 noiembrie 2026",
      ore: "8 ore academice",
      descriere: "Normele integrității academice, prevenirea plagiatului și responsabilitatea în studiu și cercetare.",
      imagine: "assets/certificat-etica-integritate-academica.jpg",
      alt: "Certificat de absolvire a programului de formare „Etica și integritatea academică”, eliberat pe numele Mirca Tudor",
    },
  ],

  /* ------------------------------------------------------------------------
     PLATFORME UNDE SUNT ACTIV
       nume, rol, descriere, url, iconita ("instagram", "youtube", "github"
       sau "web" pentru orice altceva)
     ------------------------------------------------------------------------ */
  platforme: [
    {
      nume: "Instagram · FJȘC USM",
      rol: "Administrator",
      descriere: "Gestionez pagina de Instagram a Facultății de Jurnalism și Științe ale Comunicării.",
      url: "",
      iconita: "instagram",
    },
  ],

  /* ------------------------------------------------------------------------
     EXPERIENȚĂ — „Pe unde am lucrat”. Ascunsă deocamdată: pune true când
     ai ce scrie aici. Ordonează de la cea mai recentă la cea mai veche.
     ------------------------------------------------------------------------ */
  arataExperienta: false,

  experienta: [],

  /* ========================================================================
     UNIVERSITATE — conținutul paginii universitate.html
     ======================================================================== */
  universitate: {
    institutie: "Universitatea de Stat din Moldova",
    facultate: "Facultatea de Jurnalism și Științe ale Comunicării",
    specialitate: "Producție multimedia",
    ciclu: "Licență", // ex: "Licență", "Master"
    descriere: "Studiez producția multimedia: video, foto, sunet și design pentru media digitală, legate de jurnalism.",
    site: "https://usm.md", // adresa site-ului universității, ex: "https://usm.md"

    // Anul în care ai început și câți ani durează studiile. Din ele se
    // calculează automat semestrele (sep–ian și feb–iun), anul și semestrul
    // în care ești acum și progresul de pe timeline.
    anInceput: "2026",
    aniStudiu: "3",

    // Imaginea mare de sus (16:9). Pune o poză cu universitatea, ex: "assets/usm.jpg"
    imagine: "assets/universitate.svg",
    alt: "Cadru abstract cu arcade și coloane în lumină albastră",

    /* ----------------------------------------------------------------------
       MATERIALE — tot ce încarci de la universitate

       Pune fișierele în folderul universitate/ și scrie aici calea lor,
       ex: "universitate/referat-istorie.pdf". Ține fiecare fișier sub 25 MB.
       Atenție: tot ce pui aici e public. Nu încărca acte personale.

       Câmpuri:
         titlu      numele materialului
         materie    materia; din ele se fac automat cardurile de la „Materii”
         tip        ex: "Document", "Proiect", "Video", "Prezentare", "Notițe",
                    "Certificat", "Link". Un tip nou primește automat culoare,
                    iconiță și filtru.
         semestru   numărul semestrului: 1, 2, 3...
         data       ex: "Oct 2025"
         descriere  textul afișat la materialul selectat
         fisier     opțional: fișierul din universitate/ (apar butoanele
                    „Deschide” și „Descarcă”)
         imagine    opțional: o imagine 16:9; fără ea se desenează o copertă
                    după tip
         taguri     opțional: cuvinte-cheie, se găsesc și prin căutare
         linkuri    opțional: butoane în plus, ca la proiecte
       ---------------------------------------------------------------------- */
    // Materiile din planul de studii (din dosarul studentului USM).
    // Apar pe pagina Universitate la „Materii”, chiar dacă nu au încă materiale.
    materii: [
      {
        nume: "Bazele design-ului",
        profesor: "Gabriela Cebotar",
        semestru: 1,
        forme: ["Curs", "Seminar"],
        descriere: "Limbajul vizual, compoziția, culoarea, tipografia și identitatea de brand.",
      },
      {
        nume: "Bazele sunetului",
        profesor: "Mihail Bacalov",
        semestru: 1,
        forme: ["Curs", "Seminar"],
        descriere: "Psihoacustică, formate analog și digital, DAW, interfețe audio, ton și timbru.",
      },
      {
        nume: "Gândire și scriere creativă în multimedia",
        profesor: "Laura Tugarev",
        semestru: 1,
        forme: ["Curs", "Seminar"],
        descriere: "Procesul creativ, scriere persuasivă și proiecte reale, ca campania „16 zile, 16 voci”.",
      },
      {
        nume: "Mijloace tehnice în multimedia",
        profesor: "Sergiu Pascaru",
        semestru: 1,
        forme: ["Curs", "Seminar", "Laborator"],
        descriere: "Echipamentele de producție video, camera de studio, accesoriile și montajul.",
      },
      {
        nume: "Managementul experienței",
        profesor: "Eugen Boico",
        semestru: 1,
        forme: ["Laborator"],
        descriere: "Experiența clientului (CX), identitatea unui start-up și studiul de piață.",
      },
    ],
    materiale: [
      {
        titlu: "Hora Play · Rockstar-ul Moldovei",
        materie: "Managementul experienței",
        tip: "Prezentare",
        semestru: 1,
        data: "Dec 2026",
        descriere:
          "Prezentare web pentru Hora Play, un studio de jocuri video din Moldova: dogma pe care o distruge, identitatea, menirea, misiunea, viziunea și impactul, brandbook-ul, segmentarea pieței, concurența, modelul de preț (Penetration Price) și Customer Journey Map al jucătorului.",
        imagine: "universitate/hora-play/img/coperta.jpg",
        alt: "Coperta prezentării: titlul Hora Play lângă logo, o horă de dansatori colorați în jurul unui buton play",
        taguri: ["Customer experience", "Customer Journey Map", "Game dev"],
        linkuri: [{ text: "Deschide prezentarea", url: "universitate/hora-play/" }],
      },
      {
        titlu: "Omul care aleargă · Ruta Nr. 20",
        materie: "Gândire și scriere creativă în multimedia",
        tip: "Prezentare",
        semestru: 1,
        data: "Nov 2026",
        descriere:
          "Prezentare despre procesul creativ, de la idee la rezultat, pe un proiect propriu: un traseu de alergare de 20 km prin Chișinău care desenează pe hartă silueta unui om care aleargă (GPS art). Alergat pe 20.11.2026, în 2h 9m.",
        imagine: "universitate/omul-care-alearga/img/coperta.jpg",
        alt: "Silueta unui om care aleargă, desenată cu roșu pe străzile Chișinăului",
        taguri: ["GPS art", "Strava", "Proces creativ"],
        linkuri: [{ text: "Deschide prezentarea", url: "universitate/omul-care-alearga/" }],
      },
      {
        titlu: "16 Zile. 16 Voci. · expoziție de fotografie",
        materie: "Gândire și scriere creativă în multimedia",
        tip: "Proiect",
        semestru: 1,
        data: "Nov 2026",
        descriere:
          "Expoziție de fotografie a grupei PM266 în campania națională „16 zile de activism împotriva violenței în bază de gen”. Fobiile și maniile devin limbajul vizual pentru urmele invizibile ale violenței: 17 postere, fiecare cu vocea lui, ascultată prin cod QR. Lansare: 30 noiembrie 2026, Mediacor.",
        imagine: "16voci16zile/img/og.jpg",
        alt: "Bannerul expoziției 16 Zile. 16 Voci.: titlul mare și trei portrete alb-negru",
        taguri: ["Fotografie", "Campanie socială", "Expoziție"],
        linkuri: [{ text: "Deschide expoziția", url: "16voci16zile/" }],
      },
      {
        titlu: "Camera de producție și accesorii adiționale",
        materie: "Mijloace tehnice în multimedia",
        tip: "Prezentare",
        semestru: 1,
        data: "Nov 2026",
        descriere:
          "Prezentare interactivă cu o cameră 3D modelată în Blender: componentele camerei de producție, accesoriile, configurațiile tipice și drumul imaginii prin cameră. Tema 5.1.",
        imagine: "universitate/camera-productie/img/coperta.jpg",
        alt: "Cameră de producție echipată cu matte box, follow focus, monitor și microfon",
        taguri: ["3D", "Blender", "Tema 5.1"],
        linkuri: [{ text: "Deschide prezentarea 3D", url: "universitate/camera-productie/" }],
      },
    ],
  },
};
