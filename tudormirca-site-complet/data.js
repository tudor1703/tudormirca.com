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
    { eticheta: "Acasă", media: "assets/studio/trezire.mp4", secunde: 3.5 },
    { eticheta: "Pe drum", media: "assets/studio/drum-spre-universitate.mp4", secunde: 2.6 },
    { eticheta: "Universitate", media: "assets/studio/lucru.mp4", secunde: 2.4 },
    { eticheta: "Pe drum", media: "assets/studio/drum-spre-casa.mp4", secunde: 2.6 },
    { eticheta: "Acasă", media: "assets/studio/lucru.mp4", secunde: 2.4 },
    { eticheta: "Acasă", media: "assets/studio/culcare.mp4", secunde: 3.5 },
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
      titlu: "Hora Play · Rockstar-ul Moldovei",
      categorie: "Design",
      taguri: ["UI/UX Design", "Graphic Design"],
      data: "Dec 2026",
      imagine: "universitate/hora-play/img/coperta.jpg",
      alt: "Coperta prezentării: titlul Hora Play lângă logo, o horă de dansatori colorați în jurul unui buton play",
      descriere: "Slide-urile pentru Hora Play, un studio de jocuri video din Moldova: dogma, fundația, piața, Customer Journey Map și brandbook-ul.",
      linkuri: [
        { text: "Deschide în Figma", url: "https://www.figma.com/design/Hwj2kUyqyq7HETEHbcXrjb/Untitled?node-id=0-1" },
        { text: "Vezi prezentarea", url: "universitate/hora-play/" },
      ],
    },
    {
      titlu: "Camera de producție",
      categorie: "Design",
      taguri: ["Web Design", "3D Modeling"],
      data: "Nov 2026",
      imagine: "universitate/camera-productie/img/coperta.jpg",
      alt: "Cameră de producție echipată cu matte box, follow focus, monitor și microfon",
      descriere: "Macheta paginii interactive despre camera de producție și accesoriile ei, cu o cameră 3D modelată în Blender.",
      linkuri: [
        { text: "Deschide în Figma", url: "https://www.figma.com/design/Hwj2kUyqyq7HETEHbcXrjb/Untitled?node-id=12-458" },
        { text: "Vezi pagina", url: "universitate/camera-productie/" },
      ],
    },
    {
      titlu: "Omul care aleargă · Ruta Nr. 20",
      categorie: "Design",
      taguri: ["Web Design", "Content Creation"],
      data: "Nov 2026",
      imagine: "universitate/omul-care-alearga/img/coperta.jpg",
      alt: "Silueta unui om care aleargă, desenată cu roșu pe străzile Chișinăului",
      descriere: "Macheta prezentării despre un traseu de 20 km prin Chișinău care desenează pe hartă silueta unui om care aleargă (GPS art).",
      linkuri: [
        { text: "Deschide în Figma", url: "https://www.figma.com/design/SqsOybxH4iWcS2s6UOzsxb/Untitled?node-id=6-484" },
        { text: "Vezi prezentarea", url: "universitate/omul-care-alearga/" },
      ],
    },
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
      tip: "Freelance",
      nume: "Montaj video, ca freelancer",
      oras: "Chișinău",
      perioada: "2026 – prezent",
      detalii: "Video editor · proiecte pentru companii din Moldova",
      descriere:
        "Montez videouri pentru companii din Moldova: clipuri de prezentare, reclame și conținut pentru social media, de la materialul brut până la varianta finală.",
      puncte: [
        "Montaj, ritm și poveste pentru clipuri de prezentare și reclame",
        "Color grading și sunet pentru varianta finală, adaptată pentru fiecare rețea socială",
      ],
      hardSkills: ["Video Editing", "Color Grading", "Sound Design"],
    },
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
          "Prezentare web pentru Hora Play, un studio de jocuri video din Moldova: dogma pe care o distruge, identitatea, menirea, misiunea, viziunea și impactul, brandbook-ul, segmentarea pieței, concurența, modelul de preț (Skimming Price) și Customer Journey Map al jucătorului.",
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
  /* ------------------------------------------------------------------------
     DINCOLO DE MUNCĂ — muzica pe care o ascult și alergările mele (pagina principală)
     Piesele vin din playlistul Spotify „Your Top Songs 2026”. Fiecare piesă are
     titlul, artistul, id-ul Spotify (din linkul open.spotify.com/track/ID)
     și coperta (640 px). Ordinea de aici e ordinea din carusel.
     Dacă lista e goală, secțiunea nu apare.
     ------------------------------------------------------------------------ */
  dincolo: {
    titlu: "Dincolo de muncă",
    text: "Ce ascult cât montez, desenez și scriu cod și cât alerg ca să-mi limpezesc capul: anul meu 2026, din Spotify și Strava.",
    playlist: "https://open.spotify.com/playlist/37i9dQZEVXgKefHvWRGBtO",
    /* Alergările mele din 2026, de pe Strava. Pentru fiecare: numele, data (ora locală),
       km, timpul în mișcare (secunde), urcarea (m), id-ul activității (strava.com/activities/ID)
       și forma traseului (puncte „x y” într-un pătrat 0–200; fără coordonate GPS reale,
       iar primii și ultimii 400 m sunt tăiați, ca să nu se vadă de unde pornesc). */
    alergari: {
      titlu: "În mișcare",
      text: "Alergările mele din 2026, de pe Strava.",
      profil: "https://www.strava.com/athletes/173058521",
      lista: [
        { nume: "Running man", data: "2026-11-19T01:23", km: 20.004, timp: 7747, urcare: 188, id: "21041920989",
          traseu: "102 200,96 198,88 187,83 184,73 176,74 170,79 166,91 158,95 153,105 143,110 137,119 127,117 121,112 116,102 106,97 101,87 91,82 86,77 81,66 73,60 70,51 81,46 85,36 96,31 93,26 88,20 82,25 87,35 96,39 91,45 86,54 76,59 71,56 61,51 56,46 53,35 62,30 57,20 47,15 42,7 31,10 25,15 21,25 11,29 6,38 0,43 5,48 10,54 21,60 24,63 35,58 39,49 49,51 54,56 59,66 64,71 59,81 51,86 55,91 60,101 59,106 59,114 67,113 72,112 71,115 66,111 61,100 58,96 57,85 54,80 52,75 56,65 66,63 70,86 90,81 85,75 81,71 77,76 81,86 91,91 96,101 106,106 111,111 116,123 126,126 130,135 138,141 141,143 147,150 159,152 166,161 171,167 168,177 159,183 156,189 153,187 154,182 157,171 165,166 169" },
        { nume: "Tuff runeț", data: "2026-10-14T09:19", km: 15.49, timp: 5012, urcare: 178, id: "20578511636",
          traseu: "169 189,165 192,159 198,156 200,149 195,145 192,142 190,134 185,131 183,124 178,121 175,115 169,112 165,109 162,103 155,100 152,93 148,89 146,85 144,77 142,75 138,75 129,75 125,75 116,75 112,76 108,79 99,81 95,86 88,87 84,89 80,93 72,92 69,97 63,98 59,99 55,99 46,99 42,100 34,97 31,92 24,89 21,86 18,80 16,73 16,67 10,64 7,61 4,55 1,51 3,43 7,40 9,33 15,31 19,32 23,36 29,41 29,49 28,52 25,56 22,63 19,66 16,74 17,81 27,87 33,90 37,93 39,99 39,99 43,99 52,99 56,98 60,103 61,107 63,115 62,117 63,116 68,123 71,124 72,129 78,131 82,138 83,142 85,144 87,146 95,148 99,150 108,151 112,152 116,155 125,157 128,157 137,157 141,156 150,155 154,154 158,154 166,156 170,162 176,165 180" },
        { nume: "Evening Run", data: "2026-09-02T19:10", km: 17.625, timp: 5230, urcare: 131, id: "20008891435",
          traseu: "91 200,98 194,111 182,118 176,125 165,126 156,128 147,130 130,132 121,135 104,135 95,137 77,142 72,139 76,128 66,132 65,127 51,120 46,114 39,125 27,128 19,129 4,121 0,114 15,112 24,105 29,88 30,79 28,66 39,59 43,61 51,77 44,85 43,103 41,112 40,120 37,127 21,130 13,123 1,118 4,114 21,108 28,99 31,82 29,74 30,62 41,59 48,66 50,81 42,90 42,107 41,116 38,125 25,128 17,132 9,119 0,116 8,111 25,104 30,95 31,77 28,71 33,58 44,62 52,77 43,86 42,95 42,112 40,121 36,127 21,130 12,130 5,117 5,115 14,107 28,99 31,91 31,74 30,68 37,60 49,67 50,83 43,91 42,100 41,118 38,124 33,129 16,132 7,125 2,116 10,114 19,102 30,93 32,76 29,70 34,64 40,64 51,72 47,88 42,97 42" },
        { nume: "Night runeț", data: "2026-08-14T03:59", km: 9.546, timp: 2694, urcare: 116, id: "19733095016",
          traseu: "110 103,105 106,97 109,92 109,82 109,77 108,73 109,64 112,59 114,50 118,47 121,41 129,38 132,36 137,32 146,30 150,27 158,24 162,23 166,21 176,20 181,18 190,19 195,26 200,31 200,29 200,26 194,30 191,31 189,29 193,28 193,23 199,19 195,18 186,20 182,21 177,23 168,24 163,29 156,30 151,33 142,36 138,38 134,43 126,46 122,51 114,51 110,47 107,39 103,38 99,35 90,33 86,25 80,21 77,18 74,14 66,16 61,19 52,21 48,22 43,26 34,27 29,32 21,35 17,40 9,42 5,43 1,51 0,56 2,63 7,68 9,72 9,82 12,86 12,96 10,101 9,105 10,114 13,118 16,127 20,131 21,138 28,141 31,144 33,152 31,157 31,166 33,170 35,173 39,181 45,185 47,182 53,177 55,169 60,165 62,161 64,152 69,148 71,141 77,140 82" },
        { nume: "Night Run", data: "2026-08-05T21:38", km: 7.143, timp: 1890, urcare: 54, id: "19617168170",
          traseu: "102 182,98 183,91 183,87 183,79 182,76 183,72 183,64 185,61 186,54 188,50 190,44 194,42 197,39 200,37 194,37 190,36 183,35 179,33 175,31 168,30 164,27 158,24 155,17 152,14 149,12 146,6 141,6 137,9 130,10 126,11 123,14 116,15 112,18 105,19 101,20 98,23 91,25 88,30 82,33 79,36 72,37 69,37 65,39 58,40 54,43 48,45 44,47 41,52 35,54 32,59 26,62 24,69 24,72 24,74 21,78 14,81 11,85 5,87 2,89 0,94 6,97 9,102 15,104 18,108 24,109 27,111 31,115 38,117 41,120 48,122 51,124 55,127 61,129 65,133 71,134 75,137 78,141 84,143 87,147 94,150 96,158 98,161 99,165 99,172 101,176 103,181 108,184 111,187 113,194 117,193 120,187 124,183 126,177 129,173 131,170 132,163 136,160 138,153 142,150 143" },
        { nume: "Evening Run", data: "2026-07-28T20:08", km: 11.062, timp: 3086, urcare: 83, id: "19503852328",
          traseu: "171 167,170 164,166 159,163 162,156 164,153 163,149 162,142 159,138 158,132 155,128 153,121 150,118 149,114 147,108 144,104 142,98 139,94 137,91 136,84 132,81 131,74 127,71 126,64 123,61 121,57 120,50 116,47 115,40 112,37 110,33 108,26 105,23 104,16 101,13 99,10 97,6 93,7 89,6 82,3 80,4 73,5 69,3 66,0 59,1 56,6 50,7 46,9 43,12 37,15 35,22 32,26 33,32 36,34 40,36 43,41 48,44 51,49 56,52 59,55 61,60 66,62 69,67 74,70 77,75 83,77 86,80 89,85 94,87 97,92 103,96 105,99 106,106 109,109 111,115 111,118 113,122 115,128 118,132 119,139 123,142 124,149 127,152 129,156 131,163 133,165 130,169 135,171 138,174 141,181 142,185 142,191 146,194 149,200 153,199 156,196 158,189 161,186 163,179 166,176 168" },
        { nume: "Afternoon Run", data: "2026-07-23T13:53", km: 12.21, timp: 3619, urcare: 106, id: "19430984506",
          traseu: "160 101,156 98,148 95,144 95,136 94,132 93,128 93,120 94,115 94,107 93,103 94,96 91,92 92,88 92,80 91,75 91,68 89,63 88,61 85,54 79,50 78,42 76,38 77,30 76,27 74,23 72,16 67,13 64,7 57,4 55,3 51,0 43,0 39,3 31,5 27,8 25,16 28,12 30,7 37,9 41,13 48,16 52,19 55,29 60,32 62,39 67,43 69,47 71,55 74,59 75,67 78,71 78,79 80,84 81,88 82,96 82,101 83,109 84,113 84,117 84,126 83,130 83,139 84,143 83,151 83,155 84,159 85,167 87,171 89,177 94,181 96,185 98,191 103,195 106,200 108,196 108,192 110,185 115,182 118,178 125,176 129,174 136,173 140,172 144,169 152,168 156,165 164,163 168,161 172,156 172,154 168,151 160,149 156,145 149,143 145,141 141,136 134,136 130,135 122,134 118" },
        { nume: "Rain runeț", data: "2026-07-22T20:00", km: 17.205, timp: 5425, urcare: 250, id: "19421863407",
          traseu: "154 113,155 118,151 123,147 124,139 126,135 127,130 128,122 130,118 131,109 133,106 135,99 141,96 144,93 147,87 153,84 156,78 162,75 165,72 168,65 165,63 161,58 154,56 150,49 145,46 142,42 139,38 132,37 128,37 119,36 115,36 111,36 102,35 98,34 89,34 85,34 80,31 72,29 69,22 64,18 61,11 56,8 54,4 52,1 46,3 43,11 39,14 37,18 35,27 34,31 33,40 33,44 33,52 32,57 32,61 32,69 34,74 35,81 39,86 40,89 38,97 42,101 44,98 51,96 55,89 57,85 56,81 55,74 51,69 50,65 57,67 61,69 64,75 70,79 72,86 77,90 79,94 81,102 83,106 85,114 87,118 87,127 88,131 89,135 89,144 89,148 89,157 90,161 89,165 88,173 90,177 91,184 96,187 98,194 103,198 105,200 106,192 110,189 112,182 113,179 111" },
        { nume: "Ahhh run", data: "2026-07-18T14:58", km: 17.687, timp: 6460, urcare: 321, id: "19363952812",
          traseu: "115 80,109 83,97 84,91 84,80 88,76 87,73 83,67 74,64 69,55 61,51 57,42 49,36 47,30 48,19 47,14 44,5 51,2 57,0 62,4 71,7 77,8 87,9 91,6 93,6 94,7 89,7 79,5 74,7 62,7 56,8 50,16 46,22 48,34 48,40 48,45 51,49 55,44 51,35 56,34 58,43 61,40 65,39 69,45 80,47 85,50 97,48 101,44 106,44 115,46 119,48 126,49 131,55 141,59 146,61 151,69 155,69 150,71 139,75 135,80 136,86 145,90 149,99 147,102 142,101 130,100 124,99 118,97 106,102 103,112 98,109 97,104 94,103 86,108 84,118 78,124 75,129 73,135 63,139 59,150 54,156 51,166 45,172 47,178 49,190 52,194 56,200 66,199 72,196 77,188 81,183 78,175 80,170 77,165 69,169 65,165 61,152 66,147 63,144 56,138 59" },
        { nume: "32* run", data: "2026-07-01T10:30", km: 19.048, timp: 6468, urcare: 214, id: "19137218692",
          traseu: "200 191,193 186,177 183,169 181,152 181,144 182,135 181,120 179,113 179,97 178,89 177,81 175,68 164,61 161,45 162,37 158,29 154,16 145,10 138,2 125,0 116,1 108,11 96,19 97,32 106,40 109,56 113,63 112,68 105,76 90,84 93,100 98,108 100,117 101,133 103,142 101,148 87,140 85,128 81,112 79,104 77,87 74,79 72,72 67,56 61,49 57,35 47,28 42,22 36,12 23,7 16,12 23,16 30,28 42,35 47,49 57,56 61,64 64,79 72,87 75,104 76,112 78,121 80,137 84,145 86,143 99,136 103,128 102,111 100,100 98,84 93,76 90,72 97,63 112,56 114,39 109,31 106,16 101,11 108,11 115,20 129,26 135,41 143,48 148,56 152,74 158,82 161,98 165,107 166,115 167,132 169,141 169,158 169,163 169,171 170,188 168,196 171,199 187,200 192" },
        { nume: "Recover run", data: "2026-06-25T20:45", km: 16.679, timp: 5351, urcare: 266, id: "19065757353",
          traseu: "184 98,179 97,171 96,166 95,157 96,151 96,147 96,139 94,135 94,126 94,122 93,113 90,110 87,104 83,95 83,91 83,83 79,79 76,76 73,70 67,67 64,65 55,66 51,71 44,75 43,79 44,86 50,90 51,99 54,104 54,106 51,110 43,111 39,104 34,100 32,95 33,87 31,83 29,74 27,70 25,60 25,55 25,50 25,41 26,36 26,27 27,23 28,18 29,10 33,6 35,0 42,0 45,8 49,12 52,16 54,23 60,27 63,34 69,36 73,36 77,37 87,38 91,38 100,39 105,40 114,40 118,40 123,41 132,42 137,47 144,51 147,55 150,62 157,65 161,69 169,72 172,75 175,83 171,86 168,92 162,96 159,102 152,106 149,109 146,115 139,119 137,128 135,133 134,137 132,146 130,151 129,159 127,164 126,173 124,177 122,182 121,191 121,195 119,200 115,196 112" },
        { nume: "Joskii run", data: "2026-06-14T13:12", km: 40.152, timp: 14883, urcare: 461, id: "18920466251",
          traseu: "29 31,26 31,18 36,15 38,10 44,7 47,4 49,0 55,3 57,9 62,12 64,17 70,20 72,24 73,31 76,34 78,41 81,45 83,48 84,55 89,57 91,62 97,65 100,71 106,73 109,76 111,83 116,85 119,90 127,93 130,96 133,101 138,105 140,107 148,108 151,110 154,113 161,116 163,120 169,123 168,130 164,133 161,136 159,142 155,145 153,152 148,155 146,158 143,165 139,169 136,175 132,179 130,186 127,190 125,193 124,200 120,197 118,190 111,188 109,185 106,179 99,178 96,177 88,175 85,171 78,168 75,166 72,159 70,156 67,150 62,147 60,144 57,138 52,135 49,129 44,125 41,122 39,114 37,110 38,102 39,102 42,102 52,103 56,102 60,100 67,97 69,89 74,86 77,83 77,74 67,73 62,70 55,69 51,63 45,60 43,57 40,51 35,49 31,42 33,39 32" },
        { nume: "Srun01", data: "2026-06-10T20:29", km: 12.345, timp: 3904, urcare: 262, id: "18868918460",
          traseu: "28 76,32 77,37 72,39 68,43 61,46 60,49 61,57 63,61 64,68 66,72 67,80 68,84 68,88 69,95 65,97 62,95 56,91 55,88 54,80 52,76 51,68 50,65 49,57 48,53 48,49 47,44 41,43 37,40 30,41 26,45 19,51 9,53 6,58 0,62 0,64 3,70 7,68 10,65 16,68 18,74 23,76 26,79 28,84 35,86 38,92 43,96 45,99 47,106 51,109 54,113 60,114 64,113 72,112 76,109 78,105 85,102 88,100 94,101 98,102 102,102 109,106 110,113 113,116 114,124 116,127 116,131 118,139 118,142 120,149 124,152 126,155 129,161 133,164 136,172 138,171 139,167 140,160 144,157 147,152 152,151 156,148 163,147 167,146 171,144 178,142 182,140 190,139 193,137 197,132 198,130 195,127 188,125 184,122 177,120 174,118 170,114 163,113 160,112 152,111 148" },
        { nume: "Brașov mrathon", data: "2026-05-30T08:59", km: 24.003, timp: 13928, urcare: 1100, id: "18712975900",
          traseu: "79 15,78 21,89 29,95 23,107 13,114 8,115 10,116 14,110 20,107 27,106 28,109 30,113 28,112 30,115 32,109 36,111 37,107 41,102 45,95 55,95 57,95 70,97 76,95 91,97 97,98 104,94 117,98 120,94 132,99 137,99 144,93 159,88 165,79 178,79 186,81 194,77 198,72 195,70 186,64 188,58 197,55 189,50 183,50 169,47 163,51 147,47 140,41 135,50 131,55 125,55 111,54 103,57 87,59 80,57 73,65 61,70 56,79 48,84 42,88 35,100 25,106 20,117 9,124 5,139 1,146 1,151 4,147 7,146 11,134 19,129 25,124 31,113 40,105 42,101 52,95 55,93 57,103 61,110 58,112 64,113 66,128 61,134 56,139 49,147 36,150 28,159 15,158 7,151 4,137 0,129 2,116 10,113 13,112 11,107 13,101 17,89 26,85 24,81 13,82 7" },
        { nume: "Vinaria Poiana", data: "2026-05-02T09:00", km: 12.168, timp: 5219, urcare: 312, id: "18344066487",
          traseu: "157 193,154 196,147 195,144 198,138 198,135 195,133 191,129 184,126 180,122 173,120 170,115 162,113 159,111 155,107 148,105 144,112 141,115 139,116 135,117 128,115 125,109 119,106 116,104 108,103 104,100 102,96 96,93 93,89 88,88 87,87 85,85 82,83 84,80 82,75 76,74 72,70 65,69 63,65 57,63 53,61 50,56 44,56 40,56 33,54 29,51 28,47 21,46 17,42 10,43 7,45 2,49 1,53 0,56 6,58 9,64 14,67 17,70 19,76 25,79 26,85 28,85 32,87 31,90 28,93 28,93 36,94 40,94 48,95 51,97 54,100 62,101 66,105 70,108 67,112 67,114 75,118 75,125 79,128 82,130 89,132 92,131 95,134 103,133 107,129 114,129 117,129 118,133 115,136 118,142 124,144 127,147 134,148 139,149 143,152 150,154 154,156 162,158 166" },
        { nume: "Evening Run", data: "2026-04-28T19:54", km: 15.263, timp: 5906, urcare: 238, id: "18296342313",
          traseu: "200 100,196 98,188 97,183 95,174 94,170 95,165 96,156 95,153 94,144 94,140 94,131 93,127 92,123 91,116 85,113 83,104 81,100 82,98 80,100 72,97 70,89 66,85 63,79 57,77 53,76 49,81 42,85 41,93 46,97 47,101 48,110 51,113 47,117 39,119 35,116 33,108 28,104 27,96 28,91 26,83 23,79 21,75 20,66 19,61 20,52 20,48 21,43 21,34 22,30 22,21 24,17 25,9 29,5 32,2 34,1 42,5 43,13 48,16 50,20 53,27 58,31 61,37 68,39 72,40 81,40 85,41 89,41 98,42 103,42 112,43 116,43 121,43 130,44 134,47 143,50 146,53 149,60 154,64 157,69 164,71 168,76 176,79 179,83 181,89 174,93 171,99 165,102 162,106 159,112 153,115 149,121 143,125 140,133 138,138 136,142 135,151 133,155 132,164 130,168 129" },
        { nume: "Butuceni night run", data: "2026-04-27T20:09", km: 12.653, timp: 4160, urcare: 200, id: "18282363257",
          traseu: "198 154,194 151,184 147,178 147,168 145,163 144,157 144,146 146,141 146,130 145,126 144,116 142,110 143,105 142,94 142,89 141,78 138,75 134,71 130,61 125,56 123,45 125,40 124,30 119,26 116,21 113,13 105,10 101,3 93,1 88,0 82,1 72,3 67,11 60,16 60,21 62,29 69,34 71,44 74,50 75,60 78,64 75,67 70,72 60,74 55,67 49,62 46,57 43,47 45,42 45,32 41,42 45,48 45,52 43,62 46,67 49,74 56,72 61,69 66,64 75,60 78,49 75,44 73,34 71,29 68,25 65,15 66,12 70,11 80,14 85,17 89,24 98,29 101,39 105,43 109,48 112,58 117,63 119,73 122,78 123,89 126,94 127,100 129,110 130,116 131,127 132,132 132,138 133,148 132,154 133,165 133,170 134,181 132,187 132,192 133,197 142,197 147,200 155,200 159" },
        { nume: "Morning Run", data: "2026-04-07T09:21", km: 3.377, timp: 1077, urcare: 23, id: "18008876575",
          traseu: "4 0,5 2,8 4,10 6,14 7,16 9,17 10,19 15,20 19,22 21,24 25,25 26,27 28,29 32,30 33,33 37,34 39,35 40,38 44,39 46,41 49,42 51,45 55,46 56,47 58,50 62,51 63,53 67,54 69,55 70,58 74,59 76,62 79,63 81,64 83,66 87,68 88,70 92,71 94,74 97,75 99,77 100,79 104,80 106,83 109,84 111,86 112,89 115,90 117,93 120,95 121,98 125,99 126,101 128,104 131,105 133,108 136,110 137,111 139,114 142,116 143,119 146,120 147,123 151,124 152,126 154,129 157,130 158,133 162,135 163,136 165,139 168,140 169,144 173,145 174,146 175,150 178,151 180,154 183,155 185,158 188,160 190,161 191,164 194,166 195,169 199,170 200,172 199,175 196,176 195,179 192,181 190,184 187,185 186,187 184,190 181,192 180,195 177,196 176" },
        { nume: "Morning Run", data: "2026-04-07T08:03", km: 10.787, timp: 3344, urcare: 90, id: "18008665554",
          traseu: "200 186,196 189,188 197,184 199,177 192,173 188,169 184,162 177,159 173,152 165,149 162,141 155,137 151,133 147,126 139,123 135,117 126,114 122,111 118,105 109,102 104,96 96,93 91,87 82,84 78,81 73,73 66,69 62,61 55,57 51,58 48,66 42,66 37,70 27,72 22,74 17,66 11,61 10,57 20,56 25,53 35,49 38,44 40,33 40,28 39,18 38,14 41,11 45,3 51,0 55,7 60,12 58,21 52,26 52,31 51,41 51,47 51,57 48,62 46,66 43,67 32,69 27,74 18,71 14,62 10,60 13,58 18,55 29,54 34,45 40,40 41,35 41,24 39,19 38,11 43,9 48,4 50,1 59,5 61,14 56,18 53,29 52,34 51,39 51,50 50,62 47,66 38,67 33,69 28,74 18,71 14,62 10,57 10,50 5,52 1,56 1,67 12,71 14,71 23,69 28" },
        { nume: "Lunch Run", data: "2026-04-05T12:16", km: 11.44, timp: 3489, urcare: 91, id: "17985540005",
          traseu: "0 2,2 3,6 5,8 6,11 8,13 9,15 10,19 13,21 14,25 16,27 17,29 17,33 18,35 18,40 19,42 19,46 20,49 22,50 24,53 27,55 29,57 30,60 33,61 34,65 37,66 39,69 42,71 44,72 45,75 48,77 50,80 53,82 55,83 56,87 59,88 61,91 64,92 65,94 66,97 69,98 71,102 74,103 76,105 77,108 80,110 82,113 85,114 87,116 88,119 92,121 93,124 95,126 97,127 98,131 99,133 99,137 99,139 100,141 102,144 105,146 106,149 110,150 111,151 113,150 117,150 120,150 124,149 126,149 129,150 133,151 134,152 139,152 140,151 143,151 147,151 149,154 153,155 155,158 158,159 160,160 162,163 166,164 167,166 171,168 173,169 175,172 178,174 180,177 183,178 185,180 186,183 189,184 191,187 194,189 196,190 197,194 197,195 195,198 192,200 191" },
        { nume: "Morning Run", data: "2026-04-05T07:56", km: 11.638, timp: 3522, urcare: 58, id: "17982806863",
          traseu: "200 192,199 191,196 187,195 185,192 183,191 181,189 180,186 177,185 175,182 172,181 170,179 166,177 165,176 163,173 160,172 158,170 155,169 153,168 151,166 147,164 146,162 142,161 140,159 137,157 135,156 134,152 131,151 130,147 128,146 126,144 125,141 122,140 120,136 119,135 118,133 118,129 118,126 118,123 116,121 115,118 112,117 110,116 109,113 106,111 105,108 102,106 100,105 99,102 96,101 94,98 91,96 90,93 87,92 86,90 84,87 81,86 80,83 77,81 75,80 74,77 71,75 69,72 66,71 65,68 62,66 61,65 59,62 56,60 55,57 52,56 51,54 49,51 46,47 45,46 44,44 44,44 43,40 43,37 42,33 42,31 41,28 39,26 38,24 37,20 35,19 34,15 31,13 30,11 29,8 27,6 27,2 25,0 24,2 21,3 19,5 18,8 15,8 13,5 9,4 8" },
        { nume: "Evening Run", data: "2026-04-04T19:45", km: 12.546, timp: 3920, urcare: 113, id: "17978772958",
          traseu: "189 155,185 158,177 166,172 171,164 178,160 182,156 186,148 194,143 197,132 199,128 200,119 194,115 191,111 187,104 179,99 174,91 165,87 161,83 157,75 149,72 145,72 135,73 129,75 118,76 113,77 108,79 97,77 93,78 82,79 76,79 70,80 59,77 56,75 48,72 44,67 41,62 33,67 31,71 21,72 16,77 6,74 2,69 0,63 6,61 11,58 21,54 24,48 26,38 26,32 25,23 27,20 32,11 38,13 43,18 44,27 38,32 37,43 36,49 36,54 35,55 30,52 27,41 26,35 25,25 25,22 29,19 33,11 39,14 44,24 41,28 37,34 37,45 36,50 36,59 34,63 38,67 42,76 49,80 53,86 60,89 65,96 74,99 79,102 83,108 93,111 97,117 106,121 111,124 115,132 123,136 127,143 135,147 139,155 147,159 151,163 155,170 163,174 167,182 161,186 157" },
        { nume: "Night Run", data: "2026-04-03T00:00", km: 8.283, timp: 2553, urcare: 66, id: "17955106369",
          traseu: "57 19,56 23,53 30,49 32,42 35,37 35,34 34,25 33,22 32,15 35,12 38,7 44,4 45,1 48,3 55,7 55,14 51,18 49,21 47,29 46,33 46,41 45,45 45,53 44,57 43,61 41,67 37,67 33,69 25,71 21,72 18,76 10,72 8,65 4,62 6,60 10,58 17,57 22,54 29,51 31,43 34,39 35,35 35,27 33,23 33,16 34,13 36,11 39,5 44,2 46,1 53,4 55,12 53,15 50,18 48,26 46,30 46,38 45,42 45,46 45,54 44,57 45,63 51,66 53,72 59,75 62,78 64,83 69,85 73,90 80,92 83,95 86,99 93,101 96,106 103,108 106,110 109,115 116,117 119,122 126,124 129,129 136,132 139,135 141,140 147,143 150,149 156,152 159,154 162,160 168,163 171,169 177,171 180,177 185,180 188,183 191,188 196,191 193,197 187,200 185" },
        { nume: "Night Run", data: "2026-04-02T23:22", km: 6.296, timp: 1739, urcare: 47, id: "17954590940",
          traseu: "200 175,198 178,194 182,192 184,188 188,186 189,184 192,179 192,177 190,173 185,171 183,168 179,166 177,164 175,160 171,157 169,154 165,152 163,149 161,146 157,144 155,140 151,138 148,134 144,132 142,130 140,126 136,124 134,120 129,119 127,117 125,114 120,112 118,109 113,107 111,105 108,103 103,101 101,97 96,96 94,93 89,91 87,89 84,86 80,84 77,81 73,80 70,78 68,75 65,73 64,69 60,67 57,63 54,61 51,59 50,55 46,56 44,62 42,64 40,65 37,65 31,66 29,68 23,70 21,72 16,73 13,71 11,65 9,63 8,59 8,58 11,57 14,56 19,55 22,54 28,53 30,51 32,46 35,43 36,38 37,35 37,29 36,26 36,23 35,18 34,15 35,12 39,10 42,9 44,4 46,1 48,0 53,2 56,7 57,9 56,12 55,16 51,18 49,24 48,26 48" },
        { nume: "Afternoon Run", data: "2026-04-01T13:47", km: 3.08, timp: 919, urcare: 15, id: "17936020251",
          traseu: "12 0,14 1,16 4,18 5,22 6,23 6,24 9,26 12,27 14,28 17,29 19,32 22,33 24,34 26,36 29,37 30,39 34,40 35,42 37,44 40,45 42,47 45,48 47,50 50,52 52,53 53,55 57,56 58,58 61,59 63,61 64,63 68,64 69,66 73,67 74,68 76,70 79,71 81,74 84,75 85,77 89,78 90,79 92,82 95,83 97,85 100,86 101,87 103,89 106,91 108,93 111,95 112,97 115,99 116,100 118,103 121,104 122,107 125,108 126,110 128,112 131,114 132,117 135,118 136,121 139,122 140,123 142,126 145,127 146,130 149,131 151,133 152,136 155,137 156,140 159,141 161,142 162,145 165,146 166,149 169,150 170,153 173,155 174,156 176,159 179,160 180,163 183,164 184,165 186,168 188,169 190,172 193,173 194,176 197,178 199,179 200,182 199,184 197,187 195,188 194" },
        { nume: "Lunch Run", data: "2026-04-01T11:28", km: 18.627, timp: 6636, urcare: 141, id: "17935520551",
          traseu: "200 180,193 187,179 191,173 184,160 171,154 164,147 157,135 144,128 137,117 122,111 114,101 99,95 91,90 84,80 68,73 62,59 49,59 44,66 38,71 20,74 12,59 10,57 19,48 34,39 37,30 36,13 38,7 45,5 57,13 53,21 48,40 47,49 47,65 39,67 29,70 21,65 8,59 10,55 28,48 34,30 36,20 34,13 38,0 50,5 57,21 48,31 48,40 47,58 44,66 38,71 20,73 12,59 10,56 20,54 29,38 37,29 36,12 39,6 45,0 51,14 52,22 48,41 47,50 46,66 37,68 28,71 19,64 7,59 11,54 29,47 35,37 37,19 34,12 39,0 52,6 57,15 52,32 48,41 47,59 43,66 37,71 19,73 11,64 7,56 20,54 29,38 37,29 35,19 34,6 45,0 51,14 53,22 48,41 47,50 46,59 43,68 28,71 20,64 7,59 10" },
        { nume: "Afternoon Run", data: "2026-03-31T15:51", km: 16.91, timp: 7548, urcare: 172, id: "17925976274",
          traseu: "177 200,174 197,179 190,182 187,188 181,192 179,193 176,193 168,194 164,196 155,196 151,197 143,197 139,197 135,197 126,197 125,190 116,187 113,191 111,195 98,194 95,188 96,187 100,184 107,180 109,175 108,167 107,164 110,159 116,162 119,166 117,173 114,177 114,186 113,187 117,187 116,192 110,192 105,196 98,193 95,188 97,187 101,186 105,178 109,174 108,166 109,164 112,161 114,163 118,166 116,174 114,178 114,185 112,181 109,178 106,174 98,172 95,169 87,167 83,165 79,163 71,160 68,153 71,150 71,143 72,139 73,136 70,130 64,127 61,120 55,117 52,114 49,108 43,105 40,99 35,95 32,93 29,86 23,83 20,77 14,74 12,68 17,64 20,61 22,52 24,48 24,40 25,36 25,32 25,23 24,19 23,11 21,7 20,5 13,6 9,7 5,12 0,10 1,3 1,3 3" },
        { nume: "Afternoon Run", data: "2026-03-28T17:04", km: 29.012, timp: 9716, urcare: 327, id: "17892016964",
          traseu: "200 142,192 150,176 165,168 173,147 178,137 181,127 184,105 188,90 177,76 161,69 152,53 137,45 133,34 130,14 122,7 121,0 139,8 146,16 153,35 166,44 171,61 173,68 165,83 167,90 175,98 175,114 160,123 151,138 137,147 129,154 121,146 105,140 96,128 78,121 69,115 60,100 45,101 38,109 18,102 12,94 30,84 35,73 33,56 43,61 49,81 42,92 42,102 38,110 17,101 12,94 31,83 35,64 37,56 43,62 48,78 38,85 35,104 36,106 26,109 16,94 20,85 25,77 34,67 34,57 49,67 45,78 43,99 40,104 31,104 13,98 18,96 28,76 33,66 35,59 49,69 44,79 43,99 45,107 52,121 68,127 77,139 95,146 104,147 113,132 117,121 115,106 121,105 131,101 137,86 152,78 160,91 177,98 185,119 185,130 183,140 180,161 175,170 170,186 155,194 148" },
        { nume: "Morning Run", data: "2026-03-24T07:25", km: 15.613, timp: 4906, urcare: 149, id: "17836486311",
          traseu: "184 159,179 163,169 164,164 159,155 149,151 144,146 139,137 130,133 125,123 115,119 110,111 99,108 94,104 88,96 77,92 71,85 60,81 57,76 52,66 42,61 38,51 29,47 24,40 12,37 6,34 0,39 10,42 16,40 25,33 26,28 27,24 37,19 41,21 50,27 47,32 43,46 41,52 41,60 37,55 33,45 26,42 32,42 39,53 41,59 40,54 32,48 33,42 31,51 21,57 18,67 10,70 6,78 14,75 20,73 27,68 38,61 38,57 30,63 26,64 19,57 18,51 19,44 19,47 25,58 30,63 26,64 19,68 6,74 8,77 17,74 23,72 30,65 39,66 44,77 52,81 57,79 62,81 73,81 80,79 94,78 100,76 114,75 120,76 126,74 139,74 145,83 156,88 160,92 165,102 176,106 180,116 190,121 195,132 199,138 197,144 196,154 187,159 182,169 173,174 168" },
        { nume: "Afternoon Run", data: "2026-02-17T15:25", km: 0.426, timp: 106, urcare: 4, id: "17427494231",
          traseu: "200 179,198 176,197 174,195 171,193 170,191 168,190 167,189 164,187 161,184 160,182 158,180 155,178 153,176 150,174 149,173 146,171 144,169 142,167 140,165 137,164 135,161 133,159 131,156 129,154 128,151 126,149 125,147 122,144 120,142 119,140 118,137 117,135 114,134 111,131 109,128 107,125 105,123 103,121 101,119 99,117 96,114 95,113 92,110 91,107 88,105 87,104 84,102 83,100 82,99 80,96 76,93 74,90 72,88 70,87 67,84 66,81 64,78 61,77 59,74 57,72 54,69 52,67 50,65 49,64 47,62 45,60 44,59 41,57 40,55 37,54 35,52 33,50 30,49 28,48 27,46 25,45 22,44 21,2 29,0 27" },
        { nume: "Night Run", data: "2026-02-15T03:30", km: 4.109, timp: 1309, urcare: 35, id: "17400967752",
          traseu: "28 0,29 1,32 4,34 5,37 8,38 9,39 10,42 13,44 14,46 17,47 19,48 23,49 24,51 25,55 26,56 25,59 25,61 26,63 26,66 28,68 29,71 32,73 33,75 35,77 37,78 38,81 41,82 42,85 45,87 45,88 47,90 50,91 51,93 55,94 56,95 58,97 61,98 63,100 66,101 68,103 71,104 73,105 75,107 78,108 79,110 83,111 84,112 86,114 89,115 91,117 94,118 96,120 99,121 101,122 103,124 106,125 107,127 111,128 112,129 114,132 116,133 118,135 121,136 122,138 125,139 127,141 129,143 132,144 133,146 136,147 138,147 140,145 142,143 144,141 147,140 148,139 150,137 153,137 155,139 158,140 160,142 163,143 164,145 166,147 169,148 171,150 174,151 176,152 177,154 180,155 182,157 185,159 187,161 190,162 191,164 192,167 195,168 196,171 199,172 200" },
        { nume: "Morning Run", data: "2026-02-12T06:41", km: 4.595, timp: 1464, urcare: 50, id: "17370025347",
          traseu: "192 88,189 90,183 95,180 98,175 103,172 106,169 108,163 114,160 116,155 121,153 124,147 129,144 132,141 135,136 140,133 143,127 148,125 151,122 153,117 159,114 161,107 166,104 168,97 170,93 170,89 171,81 173,78 173,71 175,67 176,63 176,59 170,56 168,51 162,48 160,44 158,40 152,37 149,32 143,29 140,24 135,21 132,18 129,13 124,10 121,5 116,3 113,0 110,3 103,6 101,12 96,14 93,20 88,23 85,26 83,31 77,34 74,39 69,42 66,45 64,50 58,53 55,58 51,61 48,67 42,69 40,72 37,78 32,80 29,87 24,90 24,92 27,98 29,101 32,106 38,108 41,111 43,117 49,119 51,124 57,127 60,132 65,135 68,138 71,143 76,146 79,151 85,154 88,157 90,161 96,164 99,169 104,173 104,178 100,181 97,184 94,189 89,192 86,198 81,200 78" },
        { nume: "Morning Run", data: "2026-02-11T06:48", km: 4.545, timp: 1409, urcare: 50, id: "17358780844",
          traseu: "189 90,186 93,180 98,178 100,172 106,169 109,166 111,161 116,158 119,152 124,150 127,144 132,142 135,139 137,133 143,131 145,125 151,122 153,120 156,114 161,111 164,105 167,101 169,94 170,90 171,86 172,78 173,74 173,68 176,64 177,61 174,56 168,53 165,48 161,45 159,43 156,37 150,35 147,29 141,27 138,21 133,19 130,16 127,11 122,8 119,3 114,1 111,0 108,5 102,8 99,13 94,16 92,21 86,24 84,27 81,32 76,35 73,40 68,43 65,46 63,51 57,54 55,60 50,62 47,68 42,71 39,73 37,79 31,82 28,87 23,90 24,93 27,98 33,101 36,107 39,110 42,112 45,118 49,120 52,125 58,127 61,133 67,135 69,138 72,144 77,146 80,151 85,154 88,157 91,162 97,164 99,170 105,173 105,179 100,181 98,184 95,189 90,192 87,197 82,200 79" },
        { nume: "Morning Run", data: "2026-02-10T06:46", km: 4.13, timp: 1323, urcare: 45, id: "17346777549",
          traseu: "200 88,197 90,192 95,189 98,184 102,182 105,178 107,174 112,171 115,166 120,164 122,159 127,156 129,154 132,148 137,146 139,141 145,138 147,136 149,131 154,128 157,123 162,120 164,115 169,112 170,108 171,101 173,98 174,91 175,87 176,84 176,77 177,74 179,67 180,65 178,62 175,57 170,55 168,50 163,47 160,42 155,40 153,37 150,33 145,30 142,25 137,23 135,20 132,15 127,13 124,8 119,6 116,1 111,0 108,2 105,7 101,10 98,14 93,17 91,20 88,25 83,28 81,32 76,35 73,40 68,43 66,45 63,50 59,53 56,58 51,61 49,63 46,69 41,71 39,76 34,79 31,81 29,86 24,89 22,95 20,97 23,102 28,105 28,108 31,115 31,118 31,126 30,128 32,131 34,136 40,138 42,143 42,146 40,153 43,157 44,160 44,167 46,171 47,177 49,180 49" },
      ],
    },
    piese: [
      { titlu: "GOSSIP (feat. Tom Morello)", artist: "Måneskin, Tom Morello", id: "44Xyja7xYPlVC6v2CeweSi", coperta: "https://i.scdn.co/image/ab67616d0000b27346e72dff16a10e1b5062fdf7" },
      { titlu: "Say My Name", artist: "David Guetta, Bebe Rexha, J Balvin", id: "4wqIXeDppYSMXaWsnTzpzT", coperta: "https://i.scdn.co/image/ab67616d0000b27378970ae7a1d564a7ba00fe39" },
      { titlu: "ZITTI E BUONI", artist: "Måneskin", id: "776AftMmFFAWUIEAb3lHhw", coperta: "https://i.scdn.co/image/ab67616d0000b2735aa05015cfa7bd2943c29b21" },
      { titlu: "L'altra dimensione", artist: "Måneskin", id: "36ONZ2CvV8KsLPapNPGTqa", coperta: "https://i.scdn.co/image/ab67616d0000b273dbc892b8194e35ca3524e767" },
      { titlu: "There's Nothing Holdin' Me Back", artist: "Shawn Mendes", id: "7JJmb5XwzOO8jgpou264Ml", coperta: "https://i.scdn.co/image/ab67616d0000b273ea3ef7697cfd5705b8f47521" },
      { titlu: "I Kissed A Girl", artist: "Katy Perry", id: "1pXrR5Y9OgcIV2JEAl2lCB", coperta: "https://i.scdn.co/image/ab67616d0000b273df35c65d88dfacb5798f7291" },
      { titlu: "Feet Don't Fail Me Now", artist: "Joy Crookes", id: "1GVkrFVc94CTjm9bdSmGjp", coperta: "https://i.scdn.co/image/ab67616d0000b2737e8ad485a6ed4febebc49311" },
      { titlu: "Therefore I Am", artist: "Billie Eilish", id: "20R4HfKloPKgXDqU7UKk3x", coperta: "https://i.scdn.co/image/ab67616d0000b2732a038d3bf875d23e4aeaa84e" },
      { titlu: "good 4 u", artist: "Olivia Rodrigo", id: "4ZtFanR9U6ndgddUvNcjcG", coperta: "https://i.scdn.co/image/ab67616d0000b273a91c10fe9472d9bd89802e5a" },
      { titlu: "Shape of You", artist: "Ed Sheeran", id: "5BhCnMoTq4qI4vf37Ohlkm", coperta: "https://i.scdn.co/image/ab67616d0000b27358f9aad6bf6fcf19aee2874e" },
      { titlu: "I WANNA BE YOUR SLAVE", artist: "Måneskin", id: "4pt5fDVTg5GhEvEtlz9dKk", coperta: "https://i.scdn.co/image/ab67616d0000b2735aa05015cfa7bd2943c29b21" },
      { titlu: "Ya Ya Ya", artist: "JONAS LOVV", id: "0BDJRKqx8Qj6EmM5o9P5Vr", coperta: "https://i.scdn.co/image/ab67616d0000b27366182e8bc8c0740392473c74" },
      { titlu: "Hot N Cold", artist: "Katy Perry", id: "1TEjSXPdAakDotj2Wji3PU", coperta: "https://i.scdn.co/image/ab67616d0000b273df35c65d88dfacb5798f7291" },
      { titlu: "Morirò da Re", artist: "Måneskin", id: "1aX0Ki80LFzzhqxqRlqbAV", coperta: "https://i.scdn.co/image/ab67616d0000b273dbc892b8194e35ca3524e767" },
      { titlu: "Sprinter", artist: "Dave, Central Cee", id: "6NYbDTmstd7JSUWl2hVBqR", coperta: "https://i.scdn.co/image/ab67616d0000b273dd9f1f94f2f9a10310a3d525" },
      { titlu: "Break Free", artist: "Ariana Grande, Zedd", id: "12KUFSHFgT0XCoiSlvdQi4", coperta: "https://i.scdn.co/image/ab67616d0000b273deec12a28d1e336c5052e9aa" },
      { titlu: "P.I.M.P. - Snoop Dogg Remix", artist: "50 Cent, Snoop Dogg", id: "0fLILzjVXRCLC0lsNKcQ8I", coperta: "https://i.scdn.co/image/ab67616d0000b273d843fabb75fef14010e30cae" },
      { titlu: "Michelle", artist: "Noam Bettan, כאן - תאגיד השידור הישראלי", id: "22g4vKHFze17AV7vnequhG", coperta: "https://i.scdn.co/image/ab67616d0000b273d1743e3c1b8cf51b4cb57731" },
      { titlu: "Alors on danse - Radio Edit", artist: "Stromae", id: "2GYHyAoLWpkxLVa4oYTVko", coperta: "https://i.scdn.co/image/ab67616d0000b273ae373174b14e3eac81554402" },
      { titlu: "The One That Got Away", artist: "Katy Perry", id: "3oL3XRtkP1WVbMxf7dtTdu", coperta: "https://i.scdn.co/image/ab67616d0000b273937af329667311f4b2831616" },
      { titlu: "Save Your Tears", artist: "The Weeknd", id: "5QO79kh1waicV47BqGRL3g", coperta: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36" },
      { titlu: "Criminal", artist: "Britney Spears", id: "6T689Jvh5KrSXyaPtUWZtQ", coperta: "https://i.scdn.co/image/ab67616d0000b2733613a80185a11b15987d2885" },
      { titlu: "BABY SAID", artist: "Måneskin", id: "2KReCz1L5XkGIBhDncQ5VZ", coperta: "https://i.scdn.co/image/ab67616d0000b27346e72dff16a10e1b5062fdf7" },
      { titlu: "Waka Waka (This Time for Africa) [The Official 2010 FIFA World Cup (TM) Song] (feat. Freshlyground)", artist: "Shakira, Freshlyground", id: "6bNB5gxFX6Q87DbQWb8OWZ", coperta: "https://i.scdn.co/image/ab67616d0000b273d6da56e427f7f87f0e544c6f" },
      { titlu: "Cake By The Ocean", artist: "DNCE", id: "76hfruVvmfQbw0eYn1nmeC", coperta: "https://i.scdn.co/image/ab67616d0000b2738d0a75346badc30c8b845be9" },
      { titlu: "Teeth", artist: "5 Seconds of Summer", id: "3NxWJWftvkstyxvb1pZlFo", coperta: "https://i.scdn.co/image/ab67616d0000b273726005f0f81903e157d9dbc7" },
      { titlu: "edamame", artist: "bbno$, Rich Brian", id: "1golLrmqyxDWedF7YUHCOD", coperta: "https://i.scdn.co/image/ab67616d0000b27390e72fba2f3f0f9889091c15" },
      { titlu: "Breathe (feat. Ina Wroldsen)", artist: "Jax Jones, Ina Wroldsen", id: "4Vbz3osCh6DwHYv5gVv5H2", coperta: "https://i.scdn.co/image/ab67616d0000b273bb3c162ddba09bfba12199ea" },
      { titlu: "Mr. Saxobeat", artist: "Alexandra Stan", id: "4AWeaimZ4Ms3quE5ggvS9q", coperta: "https://i.scdn.co/image/ab67616d0000b273fca4d431c1ef77fb6ffd9c8f" },
      { titlu: "Love Me Not", artist: "Ravyn Lenae", id: "1UNEuG9DYOWiikf00ayr52", coperta: "https://i.scdn.co/image/ab67616d0000b27333b05d358247bbe9971370f2" },
      { titlu: "Bumpy Ride", artist: "Mohombi", id: "71R6zJsrF3ffc3TBFHfivX", coperta: "https://i.scdn.co/image/ab67616d0000b2733cfcf82ef4d0685f4e4e95a5" },
      { titlu: "Mujeriego", artist: "Ryan Castro", id: "78kygHp1dvW1kncYjBgbe1", coperta: "https://i.scdn.co/image/ab67616d0000b273fe7da8627afe63f627b49a53" },
      { titlu: "Chicago", artist: "Michael Jackson", id: "5BKKy9fIJL5uM9fz1SnqyP", coperta: "https://i.scdn.co/image/ab67616d0000b27335f36cb686b0d5a12ab3a9f0" },
      { titlu: "Dai Dai", artist: "Shakira, Burna Boy", id: "0kosUz0jePvjiz4ctmR6wL", coperta: "https://i.scdn.co/image/ab67616d0000b27303cadf1b3fe324c1dc710ed4" },
      { titlu: "Tous les mêmes", artist: "Stromae", id: "6M4nkEPZMj58acftDRTuKL", coperta: "https://i.scdn.co/image/ab67616d0000b273ab580fab750cc9baf0d52b5c" },
      { titlu: "Choke Me", artist: "Alexandra Căpitănescu", id: "0itI8ykSUDp4dfwiHY6fnw", coperta: "https://i.scdn.co/image/ab67616d0000b273aeaaf1c10d06a01df94c5319" },
      { titlu: "E.T.", artist: "Katy Perry", id: "7zIIyVBJvbOrJlCuj7t24z", coperta: "https://i.scdn.co/image/ab67616d0000b2731d955011a3ed477dc77865ad" },
      { titlu: "Can't Get You out of My Head", artist: "Kylie Minogue", id: "3E7ZwUMJFqpsDOJzEkBrQ7", coperta: "https://i.scdn.co/image/ab67616d0000b2735d6121285c42ea4535e59048" },
      { titlu: "Take You Dancing", artist: "Jason Derulo", id: "3at4D3FZnJnYR0Mfcn6JSN", coperta: "https://i.scdn.co/image/ab67616d0000b273e61bf150469db99447be6206" },
      { titlu: "Chantaje (feat. Maluma)", artist: "Shakira, Maluma", id: "6mICuAdrwEjh6Y6lroV2Kg", coperta: "https://i.scdn.co/image/ab67616d0000b273eec120f35546507f59f05c41" },
      { titlu: "X", artist: "Nicky Jam, J Balvin", id: "5YUyW9opqNsMSEzzecZih1", coperta: "https://i.scdn.co/image/ab67616d0000b273072a21c666bf2f7b3fababef" },
      { titlu: "Oops!...I Did It Again", artist: "Britney Spears", id: "6naxalmIoLFWR0siv8dnQQ", coperta: "https://i.scdn.co/image/ab67616d0000b273c50b7d96737041f4bfd844d6" },
      { titlu: "Candy Shop", artist: "50 Cent, Olivia", id: "5D2mYZuzcgjpchVY1pmTPh", coperta: "https://i.scdn.co/image/ab67616d0000b27391f7222996c531b981e7bb3d" },
      { titlu: "Swalla (feat. Nicki Minaj & Ty Dolla $ign)", artist: "Jason Derulo, Nicki Minaj, Ty Dolla $ign", id: "58w5J5yNWeGZ7a4cM1rO7Y", coperta: "https://i.scdn.co/image/ab67616d0000b273e61bf150469db99447be6206" },
      { titlu: "4am", artist: "JBEE", id: "7afBX5p6Qw5RPfpedhEMWS", coperta: "https://i.scdn.co/image/ab67616d0000b273b7aa23250e4b1c40844dea84" },
      { titlu: "Hotel Room Service", artist: "Pitbull", id: "6Rb0ptOEjBjPPQUlQtQGbL", coperta: "https://i.scdn.co/image/ab67616d0000b27317db13c5730433ca2f0088e0" },
      { titlu: "Sorry", artist: "Justin Bieber", id: "09CtPGIpYB4BrO8qb1RGsF", coperta: "https://i.scdn.co/image/ab67616d0000b273f46b9d202509a8f7384b90de" },
      { titlu: "Cola Song (feat. J Balvin)", artist: "INNA, J Balvin", id: "2ZAOEPkOeZTGsjGHWyCThc", coperta: "https://i.scdn.co/image/ab67616d0000b2733a35e5d94f6cc67f4442e0a7" },
      { titlu: "No Lie", artist: "Sean Paul, Dua Lipa", id: "48QmG1dfvMuYLxMPt7KSRA", coperta: "https://i.scdn.co/image/ab67616d0000b2732d564195ed3dd7b70d64862c" },
      { titlu: "Tadow", artist: "Masego, FKJ", id: "6FMMd1fixOMmhplCevpjL7", coperta: "https://i.scdn.co/image/ab67616d0000b273e1cc2b7dd2a941579a18751a" },
      { titlu: "Smooth Criminal - 2012 Remaster", artist: "Michael Jackson", id: "5T7ywazdGIydr6JCW6t02j", coperta: "https://i.scdn.co/image/ab67616d0000b273eb2087dcd1eb61f833bdedff" },
      { titlu: "Deja Vu", artist: "INNA, Bob Taylor", id: "3V7choSVaP2zUqtIYpfynG", coperta: "https://i.scdn.co/image/ab67616d0000b2733d6413c7dc24318bdbd5b366" },
      { titlu: "One Dance", artist: "Drake, Wizkid, Kyla", id: "1zi7xx7UVEFkmKfv06H8x0", coperta: "https://i.scdn.co/image/ab67616d0000b2739416ed64daf84936d89e671c" },
      { titlu: "Per sempre sì", artist: "Sal Da Vinci", id: "5W1mx7Oeg2HxmASrth1nTt", coperta: "https://i.scdn.co/image/ab67616d0000b2739fee241bfd5d68e758b4e4e5" },
      { titlu: "Heathens", artist: "Twenty One Pilots", id: "6i0V12jOa3mr6uu4WYhUBr", coperta: "https://i.scdn.co/image/ab67616d0000b2732ca3ba8f334ca5a5f0312efb" },
      { titlu: "Beat It", artist: "Michael Jackson", id: "3BovdzfaX4jb5KFQwoPfAw", coperta: "https://i.scdn.co/image/ab67616d0000b27332a7d87248d1b75463483df5" },
      { titlu: "Hot", artist: "INNA", id: "7F1lHcpnTycnimQrCxDFI5", coperta: "https://i.scdn.co/image/ab67616d0000b2733d6413c7dc24318bdbd5b366" },
      { titlu: "Love", artist: "INNA", id: "2S6PttqbENA5jscXyLcZIT", coperta: "https://i.scdn.co/image/ab67616d0000b2733d6413c7dc24318bdbd5b366" },
      { titlu: "Wiggle (feat. Snoop Dogg)", artist: "Jason Derulo, Snoop Dogg", id: "4B4zDmbHdkXZ1wUJv1yKFy", coperta: "https://i.scdn.co/image/ab67616d0000b27364d58f6e7672baecc8972806" },
      { titlu: "5 Chiperi", artist: "Magnat, Feoctist, Irina Rimes", id: "25R9MAhXi6y9thO2SHjFVm", coperta: "https://i.scdn.co/image/ab67616d0000b27390564298de2ed8c577237890" },
      { titlu: "Rain", artist: "Aitch, AJ Tracey, Tay Keith", id: "5LBikzSkad9yQ6RH87Gdrm", coperta: "https://i.scdn.co/image/ab67616d0000b2736889b9cce35ba7035d236010" },
      { titlu: "Let's Get Loud", artist: "Jennifer Lopez", id: "6kQz6t5z1FK4uohPh8Kd73", coperta: "https://i.scdn.co/image/ab67616d0000b2739f8872d948b2f5ec7b7c830b" },
      { titlu: "I Know You Want Me (Calle Ocho)", artist: "Pitbull", id: "5RzFJd6W40SDTyZkX6xx45", coperta: "https://i.scdn.co/image/ab67616d0000b27317db13c5730433ca2f0088e0" },
      { titlu: "Con Calma", artist: "Daddy Yankee, Snow", id: "5w9c2J52mkdntKOmRLeM2m", coperta: "https://i.scdn.co/image/ab67616d0000b273896ffcd42561c44fea2bae7b" },
      { titlu: "Bangaranga", artist: "DARA", id: "6SvlfrQYzUsW5UQUpUpy26", coperta: "https://i.scdn.co/image/ab67616d0000b273ee6ff14d338a2af1edc2f5d2" },
      { titlu: "S&M", artist: "Rihanna", id: "7ySUcLPVX7KudhnmNcgY2D", coperta: "https://i.scdn.co/image/ab67616d0000b27331548865f7c729290b96c794" },
      { titlu: "Whenever, Wherever", artist: "Shakira", id: "2lnzGkdtDj5mtlcOW2yRtG", coperta: "https://i.scdn.co/image/ab67616d0000b2731f400a1f4d821b00824cf58f" },
      { titlu: "Blinding Lights", artist: "The Weeknd", id: "0VjIjW4GlUZAMYd2vXMi3b", coperta: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36" },
      { titlu: "Bang Bang", artist: "K'NAAN, Adam Levine", id: "61YzdCCBPM5Pc7lIiD5i8C", coperta: "https://i.scdn.co/image/ab67616d0000b273a3a8f20705f6f1d9adf84551" },
      { titlu: "I'm an Albatraoz", artist: "AronChupa, Little Sis Nora", id: "5MhsZlmKJG6X5kTHkdwC4B", coperta: "https://i.scdn.co/image/ab67616d0000b2734676cbf99a56d53dc494abfb" },
      { titlu: "Miss Alissa", artist: "Eagles Of Death Metal", id: "19mRNWlmHCKIlBT8WOCaXQ", coperta: "https://i.scdn.co/image/ab67616d0000b273fd8de250b9e49687b59aa21c" },
      { titlu: "Wake Up in the Sky", artist: "Gucci Mane, Bruno Mars, Kodak Black", id: "2G1tXoGBaEMJ7FKGnkf6ud", coperta: "https://i.scdn.co/image/ab67616d0000b2736e4366b5308fd1c5462eb3ab" },
      { titlu: "Give Me Everything (feat. Nayer)", artist: "Pitbull, AFROJACK, Ne-Yo, Nayer", id: "4QNpBfC0zvjKqPJcyqBy9W", coperta: "https://i.scdn.co/image/ab67616d0000b2731dc7483a9fcfce54822a2f19" },
      { titlu: "Pump It", artist: "Black Eyed Peas", id: "2ygMBIctKIAfbEBcT9065L", coperta: "https://i.scdn.co/image/ab67616d0000b273c6710b4a52539506c30e5354" },
      { titlu: "Amazing", artist: "INNA", id: "52hQY9AntPqOQM46N9BnfC", coperta: "https://i.scdn.co/image/ab67616d0000b273497e791a71b496fa4ddbc363" },
      { titlu: "...Baby One More Time", artist: "Britney Spears", id: "3MjUtNVVq3C8Fn0MP3zhXa", coperta: "https://i.scdn.co/image/ab67616d0000b27336cf58e3e7cf36a145b1da18" },
      { titlu: "POEM", artist: "The Motans, Irina Rimes", id: "7nY4dQPdqg5apceI2xnJRt", coperta: "https://i.scdn.co/image/ab67616d0000b27310593b38df1eeb9dec77b334" },
      { titlu: "Only Girl (In The World)", artist: "Rihanna", id: "2ENexcMEMsYk0rVJigVD3i", coperta: "https://i.scdn.co/image/ab67616d0000b27331548865f7c729290b96c794" },
      { titlu: "P.I.M.P.", artist: "50 Cent", id: "3G0yz3DZn3lfraledmBCT0", coperta: "https://i.scdn.co/image/ab67616d0000b273d843fabb75fef14010e30cae" },
      { titlu: "bad guy", artist: "Billie Eilish", id: "2Fxmhks0bxGSBdJ92vM42m", coperta: "https://i.scdn.co/image/ab67616d0000b27350a3147b4edd7701a876c6ce" },
      { titlu: "Poker Face", artist: "Lady Gaga", id: "1QV6tiMFM6fSOKOGLMHYYg", coperta: "https://i.scdn.co/image/ab67616d0000b273e691217483df8798445c82e2" },
      { titlu: "Feels (feat. Pharrell Williams, Katy Perry & Big Sean)", artist: "Calvin Harris, Pharrell Williams, Katy Perry, Big Sean, Funk Wav", id: "5bcTCxgc7xVfSaMV3RuVke", coperta: "https://i.scdn.co/image/ab67616d0000b2734d3fa5ce7ba599f4fd7803ef" },
      { titlu: "Jackpot", artist: "The Motans", id: "6wAggGSW9oCWlCih5GJNz8", coperta: "https://i.scdn.co/image/ab67616d0000b273715e8d46aa749e48c758f13a" },
      { titlu: "Swim", artist: "Chase Atlantic", id: "3M0lSi5WW79CXQamgSBIjx", coperta: "https://i.scdn.co/image/ab67616d0000b2735a0c2870f4f309e382d1fad6" },
      { titlu: "Despacito", artist: "Luis Fonsi, Daddy Yankee", id: "6habFhsOp2NvshLv26DqMb", coperta: "https://i.scdn.co/image/ab67616d0000b273ef0d4234e1a645740f77d59c" },
      { titlu: "California Gurls", artist: "Katy Perry, Snoop Dogg", id: "6tS3XVuOyu10897O3ae7bi", coperta: "https://i.scdn.co/image/ab67616d0000b273937af329667311f4b2831616" },
      { titlu: "Judas", artist: "Lady Gaga", id: "7F25roCtYi55JouckaayPC", coperta: "https://i.scdn.co/image/ab67616d0000b273a5d31644260279be8d0c46c0" },
      { titlu: "Love You Like A Love Song", artist: "Selena Gomez & The Scene", id: "0laYHRpNTS6i8FXdupHkJ4", coperta: "https://i.scdn.co/image/ab67616d0000b2731c8193de8d62b2ffa49a09db" },
      { titlu: "Toxic", artist: "Britney Spears", id: "6I9VzXrHxO9rA9A5euc8Ak", coperta: "https://i.scdn.co/image/ab67616d0000b273efc6988972cb04105f002cd4" },
      { titlu: "SexyBack (feat. Timbaland)", artist: "Justin Timberlake, Timbaland", id: "0O45fw2L5vsWpdsOdXwNAR", coperta: "https://i.scdn.co/image/ab67616d0000b273c6ba98fd3f3b396a6c6f7091" },
      { titlu: "Just Dance", artist: "Lady Gaga, Colby O'Donis", id: "1dzQoRqT5ucxXVaAhTcT0J", coperta: "https://i.scdn.co/image/ab67616d0000b273e691217483df8798445c82e2" },
      { titlu: "Don't Stop The Music", artist: "Rihanna", id: "0ByMNEPAPpOR5H69DVrTNy", coperta: "https://i.scdn.co/image/ab67616d0000b273f9f27162ab1ed45b8d7a7e98" },
      { titlu: "NO", artist: "Meghan Trainor", id: "7Mu9XErle0Q1u16r8HwIhY", coperta: "https://i.scdn.co/image/ab67616d0000b273cd4c7105efefabe3af0376e8" },
      { titlu: "Tequila", artist: "Blacklist, Carla's Dreams", id: "2cCnpABWKCTVXmEMxKE4wc", coperta: "https://i.scdn.co/image/ab67616d0000b2731dbb735c701b3b7dc17cbe23" },
      { titlu: "You Right", artist: "Doja Cat, The Weeknd", id: "0k4d5YPDr1r7FX77VdqWez", coperta: "https://i.scdn.co/image/ab67616d0000b27314b7b2a920a41166d53ddd49" },
      { titlu: "Traag", artist: "Bizzey, Jozo, Kraantje Pappie", id: "5fySAmiBZEILTlSwo8n4Wi", coperta: "https://i.scdn.co/image/ab67616d0000b27370d8155c9bdcec99d50e4249" },
      { titlu: "Versus", artist: "The Motans", id: "5nsWf42YcyoxVvoxHsmehx", coperta: "https://i.scdn.co/image/ab67616d0000b2738daa55c7c0d8bcd3fc627357" },
      { titlu: "Rockabye (feat. Sean Paul & Anne-Marie)", artist: "Clean Bandit, Anne-Marie, Sean Paul", id: "2hrUO4drrO63i7FYbCLBl2", coperta: "https://i.scdn.co/image/ab67616d0000b2735c66e925d8fe4c92ebfb49ed" },
      { titlu: "Bună, rea", artist: "Magnat, Feoctist", id: "50BMhzwWVW1KmipOQSW2vS", coperta: "https://i.scdn.co/image/ab67616d0000b273b5d59884e60f676408cc4e3c" },
      { titlu: "MONTERO (Call Me By Your Name)", artist: "Lil Nas X", id: "1SC5rEoYDGUK4NfG82494W", coperta: "https://i.scdn.co/image/ab67616d0000b273f27e4bdc58ebe249a6b90da0" },
    ],
  },
};
