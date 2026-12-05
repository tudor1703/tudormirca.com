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
     DINCOLO DE MUNCĂ — muzica pe care o ascult (secțiune pe pagina principală)
     Piesele vin din playlistul Spotify „Your Top Songs 2026”. Fiecare piesă are
     titlul, artistul, id-ul Spotify (din linkul open.spotify.com/track/ID)
     și coperta (640 px). Ordinea de aici e ordinea din carusel.
     Dacă lista e goală, secțiunea nu apare.
     ------------------------------------------------------------------------ */
  dincolo: {
    titlu: "Dincolo de muncă",
    text: "Muzica din căștile mele cât montez, desenez și scriu cod: topul meu din 2026, direct din Spotify.",
    playlist: "https://open.spotify.com/playlist/37i9dQZEVXgKefHvWRGBtO",
    piese: [
      { titlu: "GOSSIP (feat. Tom Morello)", artist: "Måneskin, Tom Morello", id: "44Xyja7xYPlVC6v2CeweSi", coperta: "https://i.scdn.co/image/ab67616d0000b27346e72dff16a10e1b5062fdf7" },
      { titlu: "MONTERO (Call Me By Your Name)", artist: "Lil Nas X", id: "1SC5rEoYDGUK4NfG82494W", coperta: "https://i.scdn.co/image/ab67616d0000b273f27e4bdc58ebe249a6b90da0" },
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
    ],
  },
};
