/* ==========================================================================
   site.js — LOGICA PAGINII PRINCIPALE

   Citește conținutul din data.js (sau din admin, prin _worker.js) și îl pune
   în pagină, apoi se ocupă de mișcare:
   - scrollul lin (Lenis, în vendor/)
   - intrarea în pagină după intro
   - apariția secțiunilor, perspectiva studioului, capul de redare
   - fereastra cu detaliile unei creații (în date: „proiecte”) sau ale unui certificat

   Pentru conținut nu ai nevoie de acest fișier: îl schimbi din /admin
   sau din data.js.
   ========================================================================== */

"use strict";

(function () {
  /* ------------------------------------------------------------------------
     1. DATE ȘI FUNCȚII AJUTĂTOARE
     ------------------------------------------------------------------------ */
  const DATE_SITE = typeof DATE !== "undefined" ? DATE : {};
  const FPS = Number(DATE_SITE.fps) || 25;
  const profil = DATE_SITE.profil || {};
  const linkuri = DATE_SITE.linkuri || {};
  const contact = DATE_SITE.contact || {};
  const skills = Array.isArray(DATE_SITE.skills) ? DATE_SITE.skills : [];
  const experienta = Array.isArray(DATE_SITE.experienta) ? DATE_SITE.experienta : [];
  const proiecte = Array.isArray(DATE_SITE.proiecte) ? DATE_SITE.proiecte : []; // „Creațiile mele”
  const parcurs = Array.isArray(DATE_SITE.parcurs) ? DATE_SITE.parcurs : [];
  const universitate = DATE_SITE.universitate || {};
  const cursuri = Array.isArray(DATE_SITE.cursuri) ? DATE_SITE.cursuri : [];
  const platforme = Array.isArray(DATE_SITE.platforme) ? DATE_SITE.platforme : [];
  // „Pe unde am lucrat” apare doar când data.js / adminul o cere și are ce arăta
  const arataExperienta = DATE_SITE.arataExperienta !== false && experienta.length > 0;
  const arataParcurs = parcurs.length + cursuri.length + platforme.length > 0;
  // „Dincolo de muncă”: piesele mele preferate din Spotify (data.js → dincolo.piese)
  const dincolo = DATE_SITE.dincolo || {};
  const piese = (Array.isArray(dincolo.piese) ? dincolo.piese : []).filter((p) => p && typeof p.titlu === "string" && p.titlu.trim());
  const alergari = (dincolo.alergari && Array.isArray(dincolo.alergari.lista) ? dincolo.alergari.lista : []).filter(
    (a) => a && Number(a.km) > 0
  );
  const arataDincolo = piese.length > 0 || alergari.length > 0;
  // Secvența de pe monitorul studioului (clipuri care pornesc odată cu capul de redare)
  const secventa = (Array.isArray(DATE_SITE.secventa) ? DATE_SITE.secventa : []).filter(
    (c) => c && typeof c.media === "string" && c.media.trim() && !c.media.includes("[DE COMPLETAT]")
  );
  const segmente = []; // pozițiile clipurilor pe timeline, completate în afiseazaHero
  const culori = Array.isArray(DATE_SITE.culoriCategorii) && DATE_SITE.culoriCategorii.length
    ? DATE_SITE.culoriCategorii
    : ["#38bdf8", "#a78bfa", "#34d399", "#f472b6", "#facc15", "#60a5fa", "#fb7185", "#a3e635"];

  const html = document.documentElement;
  const MARCAJ = "[DE COMPLETAT]";
  const miscareRedusa = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  function escapa(valoare) {
    const inlocuiri = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return String(valoare == null ? "" : valoare).replace(/[&<>"']/g, (c) => inlocuiri[c]);
  }

  // Textul pentru afișare: un [DE COMPLETAT] rămas din greșeală nu apare pe site
  function text(valoare) {
    return escapa(String(valoare == null ? "" : valoare).replaceAll(MARCAJ, "").trim());
  }

  const deCompletat = (valoare) => !valoare || String(valoare).includes(MARCAJ);
  const curat = (valoare) => String(valoare == null ? "" : valoare).replaceAll(MARCAJ, "").trim();
  const douaCifre = (n) => String(n).padStart(2, "0");

  function iconita(id) {
    return `<svg class="iconita" aria-hidden="true"><use href="#${id}"></use></svg>`;
  }

  // Un link gol (sau cu [DE COMPLETAT]) nu apare deloc pe site
  function legatura(url, continut, clasa, atribute = "") {
    if (deCompletat(url)) return "";
    const extern = /^https?:/.test(url) ? 'target="_blank" rel="noopener"' : "";
    return `<a class="${clasa}" href="${escapa(url)}" ${extern} ${atribute}>${continut}</a>`;
  }

  // Acordul numeralelor: 1 an, 2 ani, 20 de ani
  function numara(numar, singular, plural) {
    if (numar === 1) return `1 ${singular}`;
    const cuDe = numar >= 20 && (numar % 100 === 0 || numar % 100 >= 20);
    return `${numar} ${cuDe ? "de " : ""}${plural}`;
  }

  // Cadre → „00:02:14:08”
  function timecode(cadreTotal) {
    const cadre = Math.max(0, Math.round(cadreTotal));
    const secunde = Math.floor(cadre / FPS);
    return [Math.floor(secunde / 3600), Math.floor(secunde / 60) % 60, secunde % 60, cadre % FPS].map(douaCifre).join(":");
  }

  // „00:02:14:08 [DE COMPLETAT]” → secunde (sau null)
  function secundeDin(durata) {
    const potrivire = curat(durata).match(/^(\d{1,2}):(\d{2}):(\d{2})(?::(\d{2}))?$/);
    if (!potrivire) return null;
    const [, h, m, s, f] = potrivire.map(Number);
    return h * 3600 + m * 60 + s + (f || 0) / FPS;
  }

  // O undă audio desenată din linii. Aceeași „sămânță” dă mereu același desen.
  function unda(samanta, bare = 60, clasa = "unda") {
    let cale = "";
    for (let i = 0; i < bare; i += 1) {
      const h = 2 + Math.abs(Math.sin(i * 0.37 + samanta) * Math.cos(i * 0.11 + samanta * 2)) * 16;
      cale += `M${i * 2 + 1} ${(20 - h).toFixed(1)}V${(20 + h).toFixed(1)}`;
    }
    return `<svg class="${clasa}" viewBox="0 0 ${bare * 2} 40" preserveAspectRatio="none" aria-hidden="true"><path d="${cale}" stroke-width="1.2" stroke-linecap="round"/></svg>`;
  }

  // Cuvintele unui titlu, fiecare în „masca” lui, pentru animația de apariție
  function cuvinte(element, continut) {
    const curent = String(continut).trim();
    if (!curent) return;
    if (curent.includes(MARCAJ)) {
      element.innerHTML = text(curent);
      return;
    }
    element.innerHTML = curent
      .split(/\s+/)
      .map((cuvant, i) => `<span class="cuvant"><span class="cuvant__interior" style="--i:${i}">${escapa(cuvant)}</span></span>`)
      .join(" ");
  }

  function anunta(mesaj) {
    $("#anunt").textContent = mesaj;
  }

  let cronometruToast;
  function arataToast(mesaj) {
    const toast = $("#toast");
    toast.textContent = mesaj;
    anunta(mesaj);
    try {
      if (toast.matches(":popover-open")) toast.hidePopover();
      toast.showPopover();
    } catch (eroare) {
      return;
    }
    clearTimeout(cronometruToast);
    cronometruToast = setTimeout(() => toast.hidePopover(), 2600);
  }

  // Culoarea fiecărei categorii, în ordinea în care apar în proiecte
  const categorii = [];
  proiecte.forEach((proiect) => {
    const categorie = curat(proiect.categorie) || "Altele";
    if (!categorii.includes(categorie)) categorii.push(categorie);
  });
  const culoareCategorie = (categorie) => culori[Math.max(0, categorii.indexOf(curat(categorie) || "Altele")) % culori.length];

  const nume = curat(profil.nume) || "Tudor Mirca";

  /* ------------------------------------------------------------------------
     2. NAVIGAREA
     ------------------------------------------------------------------------ */
  const SECTIUNI = [
    { id: "creatii", nume: "Creații" },
    arataParcurs && { id: "parcurs", nume: "Parcurs" },
    arataExperienta && { id: "experienta", nume: "Experiență" },
    arataDincolo && { id: "dincolo", nume: "Dincolo de muncă" },
    { id: "contact", nume: "Contact" },
  ].filter(Boolean);

  function afiseazaNavigare() {
    $("#marca-nume").textContent = nume;
    $("#nav-lista").innerHTML = SECTIUNI.map((s) => `<li><a class="nav__link" href="#${s.id}">${s.nume}</a></li>`).join("");
    $("#nav-mobil-lista").innerHTML = SECTIUNI.map(
      (s) => `<li><a href="#${s.id}">${s.nume}</a></li>`
    ).join("");

    const buton = $("#nav-meniu");
    const panou = $("#nav-mobil");
    buton.addEventListener("click", () => {
      const deschis = buton.getAttribute("aria-expanded") === "true";
      buton.setAttribute("aria-expanded", String(!deschis));
      buton.setAttribute("aria-label", deschis ? "Deschide meniul" : "Închide meniul");
      panou.classList.toggle("nav-mobil--deschis", !deschis);
    });
  }

  function inchideMeniul() {
    $("#nav-meniu").setAttribute("aria-expanded", "false");
    $("#nav-meniu").setAttribute("aria-label", "Deschide meniul");
    $("#nav-mobil").classList.remove("nav-mobil--deschis");
  }

  /* ------------------------------------------------------------------------
     3. HERO ȘI STUDIOUL
     ------------------------------------------------------------------------ */
  function afiseazaHero() {
    document.title = `${nume} — Portofoliu`;
    $("#hero-insigna").textContent = `Portofoliu · ${new Date().getFullYear()}`;
    cuvinte($("#hero-titlu"), nume);
    $("#hero-rol").innerHTML = text(profil.rol);
    $("#hero-rol").hidden = !curat(profil.rol);
    $("#hero-descriere").innerHTML = text(profil.descriereScurta);
    $("#hero-descriere").hidden = !curat(profil.descriereScurta);

    // Numele fișierului de proiect din bara studioului
    const fisier = nume.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    $("#studio-fisier").textContent = `${fisier || "portofoliu"}.prproj`;
    $("#studio-info").textContent = `${FPS} fps · 16:9 · 4K`;

    // Monitorul: imaginea proprie sau lumina animată
    const { imagine = "", alt = "", video = "" } = profil.showreel || {};
    const ecran = $("#monitor-ecran");
    const imagineImplicita = !imagine || /(^|\/)assets\/showreel\.svg$/.test(imagine);
    ecran.insertAdjacentHTML(
      "afterbegin",
      imagineImplicita
        ? '<div class="aurora" aria-hidden="true"><i></i><i></i><i></i><i></i></div>'
        : `<img class="monitor__imagine" src="${escapa(imagine)}" alt="${escapa(alt)}" width="1920" height="1080">`
    );
    // Clipurile secvenței: la mărimea lor naturală, centrate, ca să nu-și piardă calitatea
    if (secventa.length) {
      ecran.classList.add("monitor__ecran--secventa");
      ecran.insertAdjacentHTML(
        "beforeend",
        `<div class="monitor__clipuri" aria-hidden="true">${secventa
          .map((c, i) =>
            /\.(mp4|webm|mov|m4v)([?#]|$)/i.test(curat(c.media)) || /^data:video\//i.test(c.media)
              ? `<video class="monitor__clip" data-clip="${i}" src="${escapa(curat(c.media))}" muted loop playsinline preload="auto"></video>`
              : `<img class="monitor__clip" data-clip="${i}" src="${escapa(curat(c.media))}" alt="">`
          )
          .join("")}</div>`
      );
      ecran.querySelectorAll(".monitor__clip").forEach((m) => {
        const marime = () => {
          const l = m.videoWidth || m.naturalWidth;
          const h = m.videoHeight || m.naturalHeight;
          if (!l || !h) return;
          m.style.setProperty("--l", l);
          m.style.setProperty("--h", h);
        };
        m.addEventListener(m.tagName === "VIDEO" ? "loadedmetadata" : "load", marime);
        marime();
      });
    }
    ecran.insertAdjacentHTML("beforeend", `<p class="monitor__titlu" aria-hidden="true"><small id="monitor-eticheta">Showreel</small><span class="monitor__nume">${escapa(nume)}</span></p>`);

    if (video && !deCompletat(video)) {
      const buton = $("#monitor-redare");
      buton.hidden = false;
      buton.addEventListener("click", () => {
        if (ecran.querySelector("video")) return;
        ecran.insertAdjacentHTML(
          "beforeend",
          `<video class="monitor__video" src="${escapa(video)}" ${imagineImplicita ? "" : `poster="${escapa(imagine)}"`} controls autoplay playsinline></video>`
        );
        buton.hidden = true;
      });
    }

    // Panoul „Despre mine” din stânga monitorului: poza, numele, rolul, vârsta, studiile.
    // Studiile se iau din „universitate” (aceleași date ca pe pagina Universitate).
    const avatarStudio = $("#studio-avatar");
    avatarStudio.src = profil.avatar || "assets/avatar.svg";
    avatarStudio.alt = `Portret ${nume}`;
    $("#studio-nume").textContent = nume;
    $("#studio-rol").innerHTML = text(profil.rol);
    $("#studio-rol").hidden = !curat(profil.rol);
    const varsta = Number(curat(profil.varsta));
    $("#studio-fisa").innerHTML = [
      ["Vârstă", Number.isFinite(varsta) && varsta > 0 ? numara(varsta, "an", "ani") : text(profil.varsta)],
      ["Studiez la", text(universitate.institutie)],
      ["Facultatea", text(universitate.facultate)],
      ["Specialitatea", text(universitate.specialitate)],
    ]
      .filter(([, valoare]) => valoare)
      .map(([eticheta, valoare]) => `<div><dt>${eticheta}</dt><dd>${valoare}</dd></div>`)
      .join("");

    // Timeline-ul: clipurile secvenței (Acasă, Pe drum…), fiecare cât durează.
    // Fără secvență: creațiile, ca niște cadre fixe de 20 de secunde.
    const etichete = [];
    const culoareEticheta = (e) => {
      const k = curat(e) || "Clip";
      if (!etichete.includes(k)) etichete.push(k);
      return culori[etichete.indexOf(k) % culori.length];
    };
    const clipuri = secventa.length
      ? secventa.map((c) => ({ titlu: curat(c.eticheta) || "Clip", culoare: culoareEticheta(c.eticheta), durata: Number(c.secunde) > 0 ? Number(c.secunde) : 5 }))
      : proiecte.slice(0, 8).map((p) => ({ titlu: curat(p.titlu) || "Creație", culoare: culoareCategorie(p.categorie), durata: secundeDin(p.durata) || 20 }));
    const total = clipuri.reduce((suma, c) => suma + c.durata, 0) || 240;
    const minim = total * 0.08; // un clip foarte scurt rămâne totuși vizibil

    // Unde începe și unde se termină fiecare clip pe timeline (pentru capul de redare)
    let pozitie = 0;
    if (secventa.length)
      clipuri.forEach((c) => {
        const latime = Math.max(c.durata, minim);
        segmente.push({ eticheta: c.titlu, secunde: c.durata, inceput: pozitie, latime, sfarsit: pozitie + latime });
        pozitie += latime;
      });

    $("#timeline-v1").innerHTML = clipuri.length
      ? clipuri.map((c, i) => `<span class="timeline__clip" data-clip="${i}" style="--culoare:${c.culoare};--durata:${Math.max(c.durata, minim)}">${escapa(c.titlu)}</span>`).join("")
      : '<span class="timeline__clip timeline__clip--gol"></span>';
    $("#timeline-a1").innerHTML = (clipuri.length ? clipuri : [{ durata: 1 }])
      .map((c, i) => `<span class="timeline__clip" style="--durata:${Math.max(c.durata, minim)}">${unda(i * 1.7 + 0.5, 40, "")}</span>`)
      .join("");
    $("#timeline-rigla").innerHTML = [0, 0.25, 0.5, 0.75]
      .map((p) => `<span style="left:${p * 100}%">${timecode(total * p * FPS)}</span>`)
      .join("");

    return total;
  }

  /* ------------------------------------------------------------------------
     4. BANDA, DESPRE, SKILLS
     ------------------------------------------------------------------------ */
  function afiseazaBanda() {
    let nume_ = skills.map((s) => curat(s && s.nume)).filter(Boolean);
    if (!nume_.length) nume_ = ["Montaj video", "Color grading", "Sound design", "Motion"];
    let elemente = [...nume_];
    while (elemente.length < 10) elemente = elemente.concat(nume_);
    const grup = elemente
      .map((n, i) => `<span class="banda__element">${iconita(i % 2 ? "i-unda" : "i-film")}${escapa(n)}</span>`)
      .join("");
    const banda = $("#banda");
    banda.setAttribute("aria-hidden", "true");
    banda.innerHTML = `<div class="banda__pista" style="--durata-banda:${Math.max(30, elemente.length * 3.2)}s"><div class="banda__grup">${grup}</div><div class="banda__grup">${grup}</div></div>`;
  }

  function retele() {
    const email = deCompletat(linkuri.email) ? linkuri.email : `mailto:${linkuri.email}`;
    return {
      email,
      lista: [
        { eticheta: "Instagram", iconita: "i-instagram", url: linkuri.instagram },
        { eticheta: "YouTube", iconita: "i-youtube", url: linkuri.youtube },
        { eticheta: "GitHub", iconita: "i-github", url: linkuri.github },
        { eticheta: "Email", iconita: "i-email", url: email },
      ].filter((r) => !deCompletat(r.url)),
      cv: { eticheta: "Descarcă CV", iconita: "i-descarca", url: profil.cv },
    };
  }

  /* ------------------------------------------------------------------------
     5. CREAȚII ȘI FEREASTRA DE DETALII
     ------------------------------------------------------------------------ */
  function afiseazaProiecte() {
    const lista = $("#lista-proiecte");
    if (!proiecte.length) {
      lista.innerHTML = '<li class="gol">Creațiile se adaugă din admin.</li>';
      return;
    }

    lista.innerHTML = proiecte
      .map((p, i) => {
        const categorie = curat(p.categorie) || "Altele";
        const durata = secundeDin(p.durata);
        return `
        <li class="proiect" data-apare data-categorie="${escapa(categorie)}">
          <button class="placa proiect__buton lumina-cursor" type="button" data-proiect="${i}" style="--culoare:${culoareCategorie(categorie)}">
            <span class="proiect__cadru">
              <img src="${escapa(p.imagine || "assets/placeholder.svg")}" alt="${escapa(p.alt || "")}" loading="lazy" width="1280" height="800">
              <span class="proiect__sageata">${iconita("i-sageata")}</span>
              ${durata != null ? `<span class="proiect__durata">${timecode(durata * FPS)}</span>` : ""}
            </span>
            <span class="proiect__date">
              <span class="proiect__meta"><i></i>${escapa(categorie)}${curat(p.data) ? ` · ${escapa(curat(p.data))}` : ""}</span>
              <span class="proiect__titlu" style="display:block">${text(p.titlu || "Creație")}</span>
              ${curat(p.descriere) ? `<span class="proiect__descriere">${text(p.descriere)}</span>` : ""}
            </span>
          </button>
        </li>`;
      })
      .join("");

    // Filtrele apar doar când există cel puțin două categorii
    if (categorii.length > 1) {
      const numar = (c) => proiecte.filter((p) => (curat(p.categorie) || "Altele") === c).length;
      $("#filtre").innerHTML =
        `<button class="filtru" type="button" aria-pressed="true" data-filtru="">Toate <span>${proiecte.length}</span></button>` +
        categorii
          .map((c) => `<button class="filtru" type="button" aria-pressed="false" data-filtru="${escapa(c)}" style="--culoare:${culoareCategorie(c)}"><i></i>${escapa(c)} <span>${numar(c)}</span></button>`)
          .join("");

      $("#filtre").addEventListener("click", (eveniment) => {
        const buton = eveniment.target.closest(".filtru");
        if (!buton) return;
        const ales = buton.dataset.filtru;
        $$(".filtru").forEach((b) => b.setAttribute("aria-pressed", String(b === buton)));
        $$(".proiect").forEach((element) => {
          const vizibil = !ales || element.dataset.categorie === ales;
          element.hidden = !vizibil;
          if (vizibil) element.classList.add("vizibil");
        });
        const afisate = $$(".proiect:not([hidden])").length;
        anunta(afisate === 1 ? "o creație afișată" : `${afisate} creații afișate`);
      });
    } else {
      $("#filtre").remove();
    }

    lista.addEventListener("click", (eveniment) => {
      const buton = eveniment.target.closest("[data-proiect]");
      if (buton) deschideProiect(Number(buton.dataset.proiect));
    });
  }

  let lenis = null;
  const fereastra = $("#fereastra");

  function deschideProiect(index) {
    const p = proiecte[index];
    if (!p) return;
    const categorie = curat(p.categorie) || "Altele";
    const durata = secundeDin(p.durata);
    const taguri = Array.isArray(p.taguri) ? p.taguri.filter((t) => curat(t)) : [];
    const butoane = Array.isArray(p.linkuri) ? p.linkuri : [];

    fereastra.classList.remove("fereastra--certificat");
    $("#fereastra-continut").innerHTML = `
      <div class="fereastra__cadru"><img src="${escapa(p.imagine || "assets/placeholder.svg")}" alt="${escapa(p.alt || "")}"></div>
      <div class="fereastra__corp" style="--culoare:${culoareCategorie(categorie)}">
        <span class="proiect__meta"><i></i>${escapa(categorie)}</span>
        <h3 id="fereastra-titlu">${text(p.titlu || "Creație")}</h3>
        ${p.descriere ? `<p>${text(p.descriere)}</p>` : ""}
        <dl class="fereastra__date">
          <div><dt>Categorie</dt><dd>${escapa(categorie)}</dd></div>
          <div><dt>Data</dt><dd>${text(p.data || "—")}</dd></div>
          ${String(p.durata || "").trim() ? `<div><dt>Durată</dt><dd>${durata != null ? timecode(durata * FPS) : text(p.durata)}</dd></div>` : ""}
        </dl>
        ${taguri.length ? `<ul class="taguri">${taguri.map((t) => `<li>${text(t)}</li>`).join("")}</ul>` : ""}
        ${butoane.length ? `<div class="fereastra__linkuri">${butoane
          .map((l, i) => legatura(l.url, `${text(l.text || "Deschide")} ${iconita("i-sageata")}`, `buton ${i ? "buton--sticla" : "buton--accent"} buton--mic`))
          .join("")}</div>` : ""}
      </div>`;

    if (typeof fereastra.showModal === "function") fereastra.showModal();
    else fereastra.setAttribute("open", "");
    if (lenis) lenis.stop();
  }

  function inchideProiect() {
    if (fereastra.open) fereastra.close();
  }

  $("#fereastra-inchide").addEventListener("click", inchideProiect);
  fereastra.addEventListener("click", (eveniment) => {
    if (eveniment.target === fereastra) inchideProiect(); // click pe fundal
  });
  fereastra.addEventListener("close", () => {
    if (lenis) lenis.start();
  });

  /* ------------------------------------------------------------------------
     6. PARCURS (studii, organizații, cursuri, platforme) ȘI EXPERIENȚĂ
     ------------------------------------------------------------------------ */
  const lista_ = (v) => (Array.isArray(v) ? v : typeof v === "string" && v ? [v] : []).filter((x) => curat(x) || deCompletat(x) && x);

  function taguri(eticheta, valori) {
    const v = lista_(valori);
    if (!v.length) return "";
    return `<div class="post__grup"><p class="post__grup-titlu">${eticheta}</p><ul class="taguri">${v.map((t) => `<li>${text(t)}</li>`).join("")}</ul></div>`;
  }

  // „https://www.usm.md/ceva” → „usm.md”
  const domeniu = (url) => curat(url).replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");

  function afiseazaParcurs() {
    const sectiune = $("#parcurs");
    if (!arataParcurs) {
      sectiune.hidden = true;
      return;
    }

    // Linia de timp: carduri de aceeași mărime, cu un rezumat și „Detalii”
    if (!parcurs.length) $("#parcurs-linie").hidden = true;
    $("#lista-parcurs").innerHTML = parcurs
      .map((e, i) => {
        const puncte = lista_(e.puncte).length;
        const skillsNr = lista_(e.softSkills).length + lista_(e.hardSkills).length;
        const rezumat = [
          puncte ? (puncte === 1 ? "1 realizare" : `${puncte} realizări`) : "",
          skillsNr ? (skillsNr === 1 ? "1 skill" : `${skillsNr} skills`) : "",
        ].filter(Boolean).join(" · ");
        return `
        <li class="placa post post--parcurs lumina-cursor" data-apare>
          <div class="post__lateral">
            <p class="post__perioada">${text(e.perioada || MARCAJ)}</p>
            ${curat(e.tip) ? `<span class="post__tip">${escapa(curat(e.tip))}</span>` : ""}
            ${curat(e.oras) ? `<p class="post__oras">${escapa(curat(e.oras))}</p>` : ""}
          </div>
          <div class="post__corp">
            <h3 class="post__rol">${text(e.nume || MARCAJ)}</h3>
            ${e.detalii ? `<p class="post__companie">${text(e.detalii)}</p>` : ""}
            ${e.descriere ? `<p class="post__descriere">${text(e.descriere)}</p>` : ""}
            <div class="post__subsol">
              <span class="post__rezumat">${rezumat}</span>
              <button class="buton buton--sticla buton--mic" type="button" data-parcurs="${i}" aria-label="Detalii: ${escapa(curat(e.nume))}">Detalii ${iconita("i-dreapta")}</button>
            </div>
          </div>
        </li>`;
      })
      .join("");

    // Cursurile și platformele, sub linia de timp, ca niște carduri egale
    const iconite = { instagram: "i-instagram", youtube: "i-youtube", github: "i-github" };
    const iconitaPlatforma = (pl) => iconite[String(pl.iconita || "").toLowerCase()] || "i-web";
    const carduri = [
      ...cursuri.map((c, i) => {
        const meta = [c.data, c.ore].filter((x) => curat(x)).map((x) => escapa(curat(x))).join(" · ");
        return `
        <li class="placa extra lumina-cursor" data-apare>
          <div class="extra__coperta extra__coperta--certificat">
            ${c.imagine
              ? `<img src="${escapa(c.imagine)}" alt="${escapa(c.alt || "")}" loading="lazy" width="640" height="324">`
              : `<span class="extra__iconita">${iconita("i-certificat")}</span>`}
          </div>
          <div class="extra__corp">
            <span class="post__tip">Curs · certificat</span>
            <h3 class="extra__titlu">${text(c.nume || MARCAJ)}</h3>
            ${c.organizator ? `<p class="extra__text">${text(c.organizator)}</p>` : ""}
            <div class="post__subsol">
              <span class="post__rezumat">${meta}</span>
              <button class="buton buton--sticla buton--mic" type="button" data-curs="${i}" aria-label="Detalii: ${escapa(curat(c.nume))}">Detalii ${iconita("i-dreapta")}</button>
            </div>
          </div>
        </li>`;
      }),
      ...platforme.map((pl, i) => `
        <li class="placa extra lumina-cursor" data-apare>
          <div class="extra__coperta extra__coperta--platforma">
            <span class="extra__iconita">${iconita(iconitaPlatforma(pl))}</span>
          </div>
          <div class="extra__corp">
            <span class="post__tip">Platformă${curat(pl.rol) ? ` · ${escapa(curat(pl.rol))}` : ""}</span>
            <h3 class="extra__titlu">${text(pl.nume || MARCAJ)}</h3>
            ${pl.descriere ? `<p class="extra__text">${text(pl.descriere)}</p>` : ""}
            <div class="post__subsol">
              <span class="post__rezumat">${deCompletat(pl.url) ? "" : escapa(domeniu(pl.url))}</span>
              <button class="buton buton--sticla buton--mic" type="button" data-platforma="${i}" aria-label="Detalii: ${escapa(curat(pl.nume))}">Detalii ${iconita("i-dreapta")}</button>
            </div>
          </div>
        </li>`),
    ];
    const lista = $("#parcurs-carduri");
    if (!carduri.length) lista.hidden = true;
    lista.innerHTML = carduri.join("");

    // Un singur ascultător pentru toate butoanele „Detalii” din secțiune
    sectiune.addEventListener("click", (eveniment) => {
      const buton = eveniment.target.closest("[data-parcurs], [data-curs], [data-platforma]");
      if (!buton) return;
      if (buton.dataset.parcurs != null) deschideParcurs(Number(buton.dataset.parcurs));
      else if (buton.dataset.curs != null) deschideCertificat(Number(buton.dataset.curs));
      else deschidePlatforma(Number(buton.dataset.platforma));
    });
  }

  // Fereastra comună: conținut nou, apoi o deschide și oprește scrollul din spate
  function deschideFereastra(html, certificat = false) {
    fereastra.classList.toggle("fereastra--certificat", certificat);
    $("#fereastra-continut").innerHTML = html;
    if (typeof fereastra.showModal === "function") fereastra.showModal();
    else fereastra.setAttribute("open", "");
    if (lenis) lenis.stop();
  }

  const randData = (eticheta, valoare) => (curat(valoare) || deCompletat(valoare) && valoare ? `<div><dt>${eticheta}</dt><dd>${text(valoare)}</dd></div>` : "");

  function deschideParcurs(index) {
    const e = parcurs[index];
    if (!e) return;
    const puncte = lista_(e.puncte);
    const organizatie = /organiza/i.test(curat(e.tip));
    deschideFereastra(`
      <div class="fereastra__corp" style="--culoare:var(--accent)">
        <span class="proiect__meta"><i></i>${escapa(curat(e.tip) || "Parcurs")}</span>
        <h3 id="fereastra-titlu">${text(e.nume || MARCAJ)}</h3>
        ${e.detalii ? `<p class="fereastra__subtitlu">${text(e.detalii)}</p>` : ""}
        ${e.descriere ? `<p>${text(e.descriere)}</p>` : ""}
        <dl class="fereastra__date">
          ${randData("Perioada", e.perioada)}
          ${randData("Oraș", e.oras)}
          ${randData("Tip", e.tip)}
        </dl>
        ${puncte.length ? `<div class="post__grup"><p class="post__grup-titlu">${organizatie ? "Ce fac" : "Realizări"}</p><ul class="post__puncte">${puncte.map((x) => `<li>${text(x)}</li>`).join("")}</ul></div>` : ""}
        ${taguri("Soft skills", e.softSkills)}
        ${taguri("Hard skills", e.hardSkills)}
        ${e.link ? `<div class="fereastra__linkuri">${legatura(e.link, `Site-ul oficial${deCompletat(e.link) ? "" : ` · ${escapa(domeniu(e.link))}`} ${iconita("i-sageata")}`, "buton buton--accent buton--mic")}</div>` : ""}
      </div>`);
  }

  function deschideCertificat(index) {
    const c = cursuri[index];
    if (!c) return;
    deschideFereastra(`
      ${c.imagine ? `<div class="fereastra__cadru"><img src="${escapa(c.imagine)}" alt="${escapa(c.alt || "")}"></div>` : ""}
      <div class="fereastra__corp" style="--culoare:var(--accent)">
        <span class="proiect__meta"><i></i>Curs · certificat</span>
        <h3 id="fereastra-titlu">${text(c.nume || MARCAJ)}</h3>
        ${c.descriere ? `<p>${text(c.descriere)}</p>` : ""}
        <dl class="fereastra__date">
          ${randData("Organizator", c.organizator)}
          ${randData("Data", c.data)}
          ${randData("Durată", c.ore)}
        </dl>
        ${c.link ? `<div class="fereastra__linkuri">${legatura(c.link, `Verifică certificatul ${iconita("i-sageata")}`, "buton buton--accent buton--mic")}</div>` : ""}
      </div>`, Boolean(c.imagine));
  }

  function deschidePlatforma(index) {
    const pl = platforme[index];
    if (!pl) return;
    deschideFereastra(`
      <div class="fereastra__corp" style="--culoare:var(--accent)">
        <span class="proiect__meta"><i></i>Platformă</span>
        <h3 id="fereastra-titlu">${text(pl.nume || MARCAJ)}</h3>
        ${pl.descriere ? `<p>${text(pl.descriere)}</p>` : ""}
        <dl class="fereastra__date">
          ${randData("Rolul meu", pl.rol)}
          ${randData("Adresă", deCompletat(pl.url) ? pl.url : domeniu(pl.url))}
        </dl>
        ${pl.url ? `<div class="fereastra__linkuri">${legatura(pl.url, `Deschide pagina ${iconita("i-sageata")}`, "buton buton--accent buton--mic")}</div>` : ""}
      </div>`);
  }

  function afiseazaExperienta() {
    if (!arataExperienta) {
      $("#experienta").hidden = true;
      return;
    }
    $("#timeline").innerHTML = experienta
      .map(
        (e) => `
        <li class="placa post lumina-cursor" data-apare>
          <p class="post__perioada">${text(e.perioada)}</p>
          <div>
            <h3 class="post__rol">${text(e.rol)}</h3>
            <p class="post__companie">${text(e.companie)}</p>
            <p class="post__descriere">${text(e.descriere)}</p>
          </div>
        </li>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     7. CONTACT ȘI FOOTER
     ------------------------------------------------------------------------ */
  /* ------------------------------------------------------------------------
     8b. DINCOLO DE MUNCĂ: piesele mele din Spotify, într-un carusel 3D
     Copertele se rotesc ca un cover flow. Piesa din mijloc se ascultă prin
     playerul oficial Spotify (iFrame API): un preview de 30 s pentru oricine
     și piesa întreagă pentru cine e logat în Spotify în același browser.
     ------------------------------------------------------------------------ */
  function afiseazaDincolo() {
    const sectiune = $("#dincolo");
    if (!sectiune) return;
    if (!arataDincolo) {
      sectiune.remove();
      return;
    }

    $("#titlu-dincolo").textContent = curat(dincolo.titlu) || "Dincolo de muncă";
    const descriere = $("#dincolo-text");
    descriere.innerHTML = text(dincolo.text);
    descriere.hidden = !curat(dincolo.text);

    afiseazaAlergari();
    if (!piese.length) {
      $("#muzica-subtitlu").remove();
      $("#muzica").remove();
      return;
    }

    const cutie = $("#muzica");
    const scena = $("#muzica-scena");
    const lista = $("#muzica-coperti");
    const total = piese.length;
    const linkPlaylist = curat(dincolo.playlist) || "https://open.spotify.com";
    const linkPiesa = (p) => (curat(p.id) ? "https://open.spotify.com/track/" + curat(p.id) : linkPlaylist);
    // Spotify dă aceeași copertă în 640 px (b273) și în 300 px (1e02)
    const mare = (p) => curat(p.coperta);
    const mica = (p) => mare(p).replace("ab67616d0000b273", "ab67616d00001e02");

    lista.innerHTML = piese
      .map(
        (p, i) => `
        <li class="coperta">
          <button class="coperta__buton" type="button" tabindex="-1" data-i="${i}" aria-label="${escapa(`Locul ${i + 1}: ${p.titlu}${p.artist ? ", " + p.artist : ""}`)}">
            <img alt="" width="300" height="300" decoding="async" draggable="false">
            <span class="coperta__loc">#${i + 1}</span>
            <span class="coperta__info"><b>${text(p.titlu)}</b><span>${text(p.artist)}</span></span>
          </button>
        </li>`
      )
      .join("");
    const carduri = $$("#muzica-coperti .coperta");
    let curent = 0;

    // Așază copertele în jurul celei din mijloc
    function aseaza() {
      const latime = scena.clientWidth || 1000;
      const mobil = latime < 640;
      const vecini = mobil ? 2 : 3;
      const primul = mobil ? latime * 0.3 : Math.min(latime * 0.24, 300);
      const pas = mobil ? latime * 0.1 : Math.min(latime * 0.08, 104);
      carduri.forEach((card, i) => {
        const d = i - curent;
        const ad = Math.min(Math.abs(d), vecini + 1);
        const semn = Math.sign(d);
        const x = ad === 0 ? 0 : semn * (primul + (ad - 1) * pas);
        const z = ad === 0 ? 0 : -170 - (ad - 1) * 80;
        const r = ad === 0 ? 0 : -semn * 48;
        card.style.transform = `translate3d(${x.toFixed(1)}px, 0, ${z}px) rotateY(${r}deg)`;
        card.style.zIndex = String(100 - Math.abs(d));
        card.style.opacity = Math.abs(d) > vecini ? "0" : "1";
        card.style.visibility = Math.abs(d) > vecini + 1 ? "hidden" : "";
        card.classList.toggle("activa", d === 0);
        if (Math.abs(d) <= vecini + 1) {
          const img = card.querySelector("img");
          if (!img.getAttribute("src")) {
            const p = piese[i];
            if (mare(p)) {
              img.srcset = `${mica(p)} 300w, ${mare(p)} 640w`;
              img.sizes = "(max-width: 700px) 220px, 330px";
              img.src = mica(p);
            } else img.src = "assets/placeholder.svg";
          }
        }
      });
      $("#muzica-inapoi").disabled = curent === 0;
      $("#muzica-inainte").disabled = curent === total - 1;
    }

    function informatii() {
      const p = piese[curent];
      $("#muzica-pozitie").textContent = `#${curent + 1} din ${total}`;
      $("#muzica-link").href = linkPiesa(p);
      $("#muzica-anunt").textContent = `Locul ${curent + 1} din ${total}: ${curat(p.titlu)}${p.artist ? ", " + curat(p.artist) : ""}`;
      carduri.forEach((card, i) => card.querySelector("button").setAttribute("aria-current", i === curent ? "true" : "false"));
    }

    /* --- Playerul oficial Spotify --------------------------------------- */
    let controller = null;
    let apiCerut = false;
    let seReda = false;
    let redaDupaIncarcare = false;
    let ultimaPozitie = 0;
    let ultimaDurata = 0;
    const uri = (i) => (curat(piese[i].id) ? "spotify:track:" + curat(piese[i].id) : "");

    function stare(reda) {
      seReda = reda;
      cutie.classList.toggle("se-reda", reda);
      // După prima piesă pornită, playerul Spotify rămâne vizibil sub butoane
      if (reda) cutie.classList.add("a-pornit");
      $("#muzica-reda").setAttribute("aria-label", reda ? "Pune pauză" : "Ascultă piesa");
    }

    function redaCandEGata() {
      if (!controller) return;
      redaDupaIncarcare = true;
      setTimeout(() => {
        if (!redaDupaIncarcare) return;
        redaDupaIncarcare = false;
        controller.play();
      }, 1400);
    }

    function incarcaApi() {
      if (apiCerut || !uri(curent)) return;
      apiCerut = true;
      cutie.classList.add("se-incarca");
      const anterior = window.onSpotifyIframeApiReady;
      window.onSpotifyIframeApiReady = (IFrameAPI) => {
        if (typeof anterior === "function") anterior(IFrameAPI);
        IFrameAPI.createController($("#muzica-embed-tinta"), { uri: uri(curent), width: "100%", height: 80 }, (c) => {
          controller = c;
          cutie.classList.remove("se-incarca");
          c.addListener("ready", () => {
            if (!redaDupaIncarcare) return;
            redaDupaIncarcare = false;
            c.play();
          });
          c.addListener("playback_update", (e) => {
            const d = (e && e.data) || {};
            const pauza = Boolean(d.isPaused);
            // Piesa s-a terminat: trecem singuri la următoarea
            if (seReda && pauza && ultimaDurata > 0 && ultimaPozitie >= ultimaDurata - 1500 && curent < total - 1) {
              stare(false);
              mergiLa(curent + 1, true);
              return;
            }
            ultimaPozitie = Number(d.position) || 0;
            ultimaDurata = Number(d.duration) || 0;
            stare(!pauza);
          });
          if (redaDupaIncarcare) redaCandEGata();
        });
      };
      const script = document.createElement("script");
      script.src = "https://open.spotify.com/embed/iframe-api/v1";
      script.async = true;
      script.onerror = () => cutie.classList.remove("se-incarca");
      document.body.appendChild(script);
    }

    function mergiLa(index, reda) {
      const nou = Math.max(0, Math.min(total - 1, index));
      if (nou === curent) return;
      const continua = reda || seReda;
      curent = nou;
      aseaza();
      informatii();
      if (controller && uri(curent)) {
        ultimaPozitie = 0;
        ultimaDurata = 0;
        controller.loadUri(uri(curent));
        if (continua) redaCandEGata();
        else stare(false);
      }
    }

    function comutaRedarea() {
      if (!controller) {
        redaDupaIncarcare = true;
        incarcaApi();
        return;
      }
      controller.togglePlay();
    }

    /* --- Comenzi: butoane, click pe coperte, tastatură, swipe, trackpad --- */
    $("#muzica-inapoi").addEventListener("click", () => mergiLa(curent - 1));
    $("#muzica-inainte").addEventListener("click", () => mergiLa(curent + 1));
    $("#muzica-reda").addEventListener("click", comutaRedarea);

    let trasa = false;
    lista.addEventListener("click", (eveniment) => {
      const buton = eveniment.target.closest("[data-i]");
      if (!buton || trasa) return;
      const i = Number(buton.dataset.i);
      if (i === curent) comutaRedarea();
      else mergiLa(i);
    });

    scena.addEventListener("keydown", (eveniment) => {
      const taste = { ArrowLeft: -1, ArrowRight: 1 };
      if (eveniment.key in taste) {
        eveniment.preventDefault();
        mergiLa(curent + taste[eveniment.key]);
      } else if (eveniment.key === "Home" || eveniment.key === "End") {
        eveniment.preventDefault();
        mergiLa(eveniment.key === "Home" ? 0 : total - 1);
      } else if (eveniment.key === "Enter" || eveniment.key === " ") {
        eveniment.preventDefault();
        comutaRedarea();
      }
    });

    let startX = null;
    scena.addEventListener("pointerdown", (eveniment) => {
      startX = eveniment.clientX;
      trasa = false;
    });
    scena.addEventListener("pointermove", (eveniment) => {
      if (startX !== null && Math.abs(eveniment.clientX - startX) > 12) trasa = true;
    });
    const gataTras = (eveniment) => {
      if (startX === null) return;
      const dx = eveniment.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) mergiLa(curent - Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / 140)));
      setTimeout(() => (trasa = false), 0);
    };
    scena.addEventListener("pointerup", gataTras);
    scena.addEventListener("pointercancel", () => (startX = null));

    let ultimaRotita = 0;
    scena.addEventListener(
      "wheel",
      (eveniment) => {
        if (Math.abs(eveniment.deltaX) <= Math.abs(eveniment.deltaY) || Math.abs(eveniment.deltaX) < 6) return;
        eveniment.preventDefault();
        const acum = performance.now();
        if (acum - ultimaRotita < 260) return;
        ultimaRotita = acum;
        mergiLa(curent + Math.sign(eveniment.deltaX));
      },
      { passive: false }
    );

    window.addEventListener("resize", aseaza);
    aseaza();
    informatii();

    // Playerul Spotify se încarcă abia când secțiunea se apropie de ecran
    if ("IntersectionObserver" in window) {
      const vedere = new IntersectionObserver(
        ([intrare]) => {
          if (!intrare.isIntersecting) return;
          vedere.disconnect();
          incarcaApi();
        },
        { rootMargin: "400px 0px" }
      );
      vedere.observe(cutie);
    } else incarcaApi();
  }

  /* ------------------------------------------------------------------------
     8c. ALERGĂRILE MELE (Strava): cifrele anului, km pe lună și traseele
     ------------------------------------------------------------------------ */
  function afiseazaAlergari() {
    const bloc = $("#alergari");
    if (!bloc) return;
    if (!alergari.length) {
      bloc.remove();
      return;
    }
    const info = dincolo.alergari || {};
    $("#alergari-titlu").textContent = curat(info.titlu) || "În mișcare";
    const descriere = $("#alergari-text");
    descriere.innerHTML = text(info.text);
    descriere.hidden = !curat(info.text);
    const profil = $("#alergari-profil");
    if (curat(info.profil)) profil.href = curat(info.profil);
    else profil.remove();

    const numar = (n, zecimale = 0) =>
      new Intl.NumberFormat("ro-RO", { minimumFractionDigits: zecimale, maximumFractionDigits: zecimale }).format(n);
    const dataScurta = (iso) => {
      const d = new Date(String(iso || ""));
      return isNaN(d) ? "" : new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "short", year: "numeric" }).format(d);
    };
    const durata = (sec) => {
      const h = Math.floor(sec / 3600);
      const m = Math.round((sec % 3600) / 60);
      return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
    };
    const ritm = (sec, km) => {
      if (!km) return "–";
      const p = Math.round(sec / km);
      return `${Math.floor(p / 60)}:${String(p % 60).padStart(2, "0")} /km`;
    };

    // Cele mai noi primele
    const lista = alergari.slice().sort((a, b) => String(b.data).localeCompare(String(a.data)));
    const totalKm = lista.reduce((t, a) => t + Number(a.km), 0);
    const totalTimp = lista.reduce((t, a) => t + (Number(a.timp) || 0), 0);
    const totalUrcare = lista.reduce((t, a) => t + (Number(a.urcare) || 0), 0);
    const ceaMaiLunga = lista.reduce((m, a) => (Number(a.km) > Number(m.km) ? a : m), lista[0]);

    const cifre = [
      [numar(totalKm, 1), "km alergați"],
      [numar(lista.length), "alergări"],
      [numar(Math.round(totalTimp / 3600)), "ore în mișcare"],
      [numar(totalUrcare), "m urcare"],
      [numar(Number(ceaMaiLunga.km), 1), "km, cea mai lungă"],
    ];
    $("#alergari-cifre").innerHTML = cifre
      .map(([valoare, eticheta]) => `<div class="alergari__cifra"><dt>${text(eticheta)}</dt><dd>${text(valoare)}</dd></div>`)
      .join("");

    // Kilometri pe lună
    const luni = ["ian", "feb", "mar", "apr", "mai", "iun", "iul", "aug", "sep", "oct", "nov", "dec"];
    const peLuna = new Array(12).fill(0);
    lista.forEach((a) => {
      const l = Number(String(a.data).slice(5, 7)) - 1;
      if (l >= 0 && l < 12) peLuna[l] += Number(a.km);
    });
    const maxim = Math.max(...peLuna, 1);
    const lunaTop = peLuna.indexOf(Math.max(...peLuna));
    const grafic = $("#alergari-luni");
    grafic.setAttribute(
      "aria-label",
      "Kilometri pe lună: " + peLuna.map((km, i) => `${luni[i]} ${numar(km, 0)}`).join(", ")
    );
    grafic.innerHTML = peLuna
      .map(
        (km, i) => `
        <div class="alergari__luna${i === lunaTop ? " alergari__luna--top" : ""}${km ? "" : " alergari__luna--goala"}" style="--h:${(km / maxim).toFixed(3)};--k:${i}">
          <span class="alergari__luna-km">${km ? numar(km, 0) : ""}</span>
          <span class="alergari__bara"></span>
          <span class="alergari__luna-nume">${luni[i]}</span>
        </div>`
      )
      .join("");

    // Cardurile cu trasee
    const sir = $("#alergari-sir");
    sir.innerHTML = lista
      .map((a, i) => {
        const d = curat(a.traseu) ? "M" + curat(a.traseu).replace(/,/g, "L") : "";
        const link = curat(a.id) ? `https://www.strava.com/activities/${encodeURIComponent(curat(a.id))}` : "";
        const eticheta = link ? "a" : "div";
        const atribute = link ? ` href="${escapa(link)}" target="_blank" rel="noopener"` : "";
        return `
        <li class="alergare" style="--k:${Math.min(i, 6)}">
          <${eticheta} class="alergare__card"${atribute}>
            <div class="alergare__harta">
              ${d ? `<svg viewBox="-14 -14 228 228" aria-hidden="true"><path class="alergare__urma" d="${escapa(d)}"/><path class="alergare__linie" d="${escapa(d)}" pathLength="1"/></svg>` : ""}
              <span class="alergare__km">${numar(Number(a.km), 1)} <small>km</small></span>
            </div>
            <div class="alergare__text">
              <b>${text(a.nume)}</b>
              <span>${text(dataScurta(a.data))}</span>
            </div>
            <dl class="alergare__date">
              <div><dt>Ritm</dt><dd>${text(ritm(Number(a.timp), Number(a.km)))}</dd></div>
              <div><dt>Timp</dt><dd>${text(durata(Number(a.timp) || 0))}</dd></div>
              <div><dt>Urcare</dt><dd>${numar(Number(a.urcare) || 0)} m</dd></div>
            </dl>
          </${eticheta}>
        </li>`;
      })
      .join("");

    // Săgețile derulează șirul de carduri
    const pas = () => {
      const card = sir.querySelector(".alergare");
      return card ? (card.offsetWidth + 16) * Math.max(1, Math.floor(sir.clientWidth / (card.offsetWidth + 16))) : 300;
    };
    const inapoi = $("#alergari-inapoi");
    const inainte = $("#alergari-inainte");
    const actualizeaza = () => {
      inapoi.disabled = sir.scrollLeft <= 4;
      inainte.disabled = sir.scrollLeft + sir.clientWidth >= sir.scrollWidth - 4;
    };
    inapoi.addEventListener("click", () => sir.scrollBy({ left: -pas(), behavior: miscareRedusa ? "auto" : "smooth" }));
    inainte.addEventListener("click", () => sir.scrollBy({ left: pas(), behavior: miscareRedusa ? "auto" : "smooth" }));
    sir.addEventListener("scroll", actualizeaza, { passive: true });
    window.addEventListener("resize", actualizeaza);
    actualizeaza();

    // Traseele și barele se desenează când blocul intră pe ecran
    if ("IntersectionObserver" in window && !miscareRedusa) {
      const vedere = new IntersectionObserver(
        (intrari) => {
          intrari.forEach((intrare) => {
            if (!intrare.isIntersecting) return;
            intrare.target.classList.add("e-vizibil");
            vedere.unobserve(intrare.target);
          });
        },
        { threshold: 0.2 }
      );
      vedere.observe(grafic);
      vedere.observe(sir);
    } else {
      grafic.classList.add("e-vizibil");
      sir.classList.add("e-vizibil");
    }
  }

  /* ------------------------------------------------------------------------
     8d. GLOBUL: puncte pe uscat (assets/glob-puncte.json), punct albastru
     pe Moldova. Se învârte cu mouse-ul sau cu degetul, apoi revine încet
     la Moldova. Desenează doar cât timp e pe ecran.
     ------------------------------------------------------------------------ */
  function initGlob() {
    const cutie = $("#glob");
    const canvas = $("#glob-canvas");
    if (!cutie || !canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const eticheta = $("#glob-eticheta");
    const MOLDOVA = { lat: 47.0, lon: 28.5 };
    const rad = Math.PI / 180;
    let puncte = null; // [lat, lon, lat, lon, ...]
    let vedere = { lat: MOLDOVA.lat - 12, lon: MOLDOVA.lon - 40 }; // pornește puțin rotit, apoi „ajunge” la Moldova
    let viteza = { lat: 0, lon: 0 };
    let trage = null;
    let ultimaAtingere = -1e9;
    let vizibil = false;
    let cadru = 0;
    let marime = 0;
    let dpr = 1;

    function dimensiune() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      marime = cutie.clientWidth;
      canvas.width = Math.round(marime * dpr);
      canvas.height = Math.round(marime * dpr);
    }

    function proiecteaza(lat, lon) {
      const f = lat * rad, l = (lon - vedere.lon) * rad, c = vedere.lat * rad;
      const cf = Math.cos(f), sf = Math.sin(f);
      return [cf * Math.sin(l), sf * Math.cos(c) - cf * Math.sin(c) * Math.cos(l), sf * Math.sin(c) + cf * Math.cos(c) * Math.cos(l)];
    }

    function deseneaza(timp) {
      const W = canvas.width, R = W * 0.46, cx = W / 2, cy = W / 2;
      ctx.clearRect(0, 0, W, W);
      // sfera
      const g = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      g.addColorStop(0, "#1b1c24");
      g.addColorStop(1, "#08080b");
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.lineWidth = 1.2 * dpr;
      ctx.strokeStyle = "rgba(255,107,44,0.35)";
      ctx.stroke();
      // uscatul, ca puncte
      if (puncte) {
        const r0 = Math.max(1, W / 520);
        for (let i = 0; i < puncte.length; i += 2) {
          const [x, y, z] = proiecteaza(puncte[i], puncte[i + 1]);
          if (z <= 0) continue;
          ctx.globalAlpha = 0.25 + z * 0.65;
          ctx.fillStyle = z > 0.55 ? "#ffb38a" : "#ff8a4c";
          ctx.beginPath();
          ctx.arc(cx + x * R, cy - y * R, r0 * (0.6 + z * 0.7), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      // Moldova: punctul albastru care pulsează
      const [mx, my, mz] = proiecteaza(MOLDOVA.lat, MOLDOVA.lon);
      if (mz > 0) {
        const px = cx + mx * R, py = cy - my * R;
        const puls = miscareRedusa ? 0.5 : (timp / 1600) % 1;
        ctx.beginPath();
        ctx.arc(px, py, (8 + puls * 26) * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59,130,246,${0.45 * (1 - puls) * mz})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(px, py, 6.5 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = "#3b82f6";
        ctx.shadowColor = "rgba(59,130,246,0.9)";
        ctx.shadowBlur = 16 * dpr;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.lineWidth = 2 * dpr;
        ctx.strokeStyle = "#fff";
        ctx.stroke();
      }
      eticheta.style.opacity = mz > 0.35 ? "1" : "0";
      eticheta.style.transform = `translate(${((cx + mx * R) / dpr).toFixed(1)}px, ${((cy - my * R) / dpr).toFixed(1)}px)`;
    }

    function pas(timp) {
      cadru = 0;
      if (!vizibil) return;
      if (!trage) {
        vedere.lon += viteza.lon;
        vedere.lat += viteza.lat;
        viteza.lon *= 0.94;
        viteza.lat *= 0.94;
        // după o pauză, globul revine încet la Moldova
        if (timp - ultimaAtingere > 2200 && Math.abs(viteza.lon) + Math.abs(viteza.lat) < 0.05) {
          let d = ((MOLDOVA.lon - vedere.lon + 540) % 360) - 180;
          vedere.lon += d * 0.035;
          vedere.lat += (MOLDOVA.lat - vedere.lat) * 0.035;
        }
      }
      vedere.lat = Math.max(-75, Math.min(75, vedere.lat));
      deseneaza(timp);
      cadru = requestAnimationFrame(pas);
    }
    const porneste = () => {
      if (!cadru && vizibil) cadru = requestAnimationFrame(pas);
    };

    canvas.addEventListener("pointerdown", (e) => {
      trage = { x: e.clientX, y: e.clientY };
      viteza = { lat: 0, lon: 0 };
      canvas.setPointerCapture(e.pointerId);
      cutie.classList.add("se-trage");
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!trage) return;
      const k = 180 / (marime * 1.15);
      const dx = (e.clientX - trage.x) * k, dy = (e.clientY - trage.y) * k;
      vedere.lon -= dx;
      vedere.lat += dy;
      viteza = { lon: -dx, lat: dy };
      trage = { x: e.clientX, y: e.clientY };
      ultimaAtingere = performance.now();
    });
    const gata = () => {
      trage = null;
      ultimaAtingere = performance.now();
      cutie.classList.remove("se-trage");
    };
    canvas.addEventListener("pointerup", gata);
    canvas.addEventListener("pointercancel", gata);

    dimensiune();
    window.addEventListener("resize", () => {
      dimensiune();
      if (!cadru) deseneaza(performance.now());
    });

    const incarca = () => {
      if (puncte) return;
      puncte = [];
      fetch("assets/glob-puncte.json")
        .then((r) => r.json())
        .then((date) => {
          puncte = Array.isArray(date) ? date : [];
        })
        .catch(() => {});
    };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        ([intrare]) => {
          vizibil = intrare.isIntersecting;
          if (vizibil) {
            incarca();
            porneste();
          }
        },
        { rootMargin: "200px 0px" }
      ).observe(cutie);
    } else {
      vizibil = true;
      incarca();
      porneste();
    }
  }

  function afiseazaContact() {
    const { email, lista, cv } = retele();
    $("#titlu-contact").innerHTML = text(contact.titlu || "Hai să lucrăm împreună");
    $("#contact-text").innerHTML = text(contact.text);
    $("#contact-text").hidden = !curat(contact.text);
    $("#contact-butoane").innerHTML =
      legatura(email, `Scrie-mi un email ${iconita("i-dreapta")}`, "buton buton--accent") +
      lista
        .slice(0, 3)
        .map((r) => legatura(r.url, iconita(r.iconita), "buton-rotund", `aria-label="${r.eticheta}" title="${r.eticheta}"`))
        .join("");

    $("#subsol-nume").textContent = nume;
    $("#subsol-rol").innerHTML = text(curat(profil.descriereScurta) || profil.rol);
    $("#subsol-navigare").innerHTML =
      SECTIUNI.map((s) => `<li><a href="#${s.id}">${s.nume}</a></li>`).join("") +
      `<li><a href="universitate.html">Universitate</a></li>`;
    const reteleSubsol = [...lista, cv].filter((r) => !deCompletat(r.url));
    $("#subsol-retele").innerHTML = reteleSubsol
      .map((r) => `<li>${legatura(r.url, `${iconita(r.iconita)}<span>${r.eticheta}</span>`, "", r === cv ? "download" : "")}</li>`)
      .join("");
    $("#subsol-retele").parentElement.hidden = !reteleSubsol.length;
    $("#an-curent").textContent = new Date().getFullYear();
    $("#subsol-copyright").textContent = nume;
    $("#tc-final").textContent = timecode(60 * FPS);
    $("#subsol-gigant").textContent = nume;
  }

  /* ------------------------------------------------------------------------
     8. PUNEREA ÎN PAGINĂ
     ------------------------------------------------------------------------ */
  afiseazaNavigare();
  const durataTotala = afiseazaHero();
  afiseazaBanda();
  afiseazaProiecte();
  afiseazaParcurs();
  afiseazaExperienta();
  afiseazaDincolo();
  initGlob();
  afiseazaContact();

  // Titlurile de secțiune, despărțite în cuvinte
  $$(".titlu-split").forEach((titlu) => cuvinte(titlu, titlu.textContent));

  // Linkurile necompletate afișează un mesaj
  document.addEventListener("click", (eveniment) => {
    const link = eveniment.target.closest("[data-de-completat]");
    if (!link) return;
    eveniment.preventDefault();
    arataToast("Link de completat în admin");
  });

  // O imagine lipsă e înlocuită cu una neutră
  document.addEventListener(
    "error",
    (eveniment) => {
      const imagine = eveniment.target;
      if (imagine.tagName === "IMG" && !imagine.src.endsWith("assets/placeholder.svg")) imagine.src = "assets/placeholder.svg";
    },
    true
  );

  /* ------------------------------------------------------------------------
     9. INTRAREA ÎN PAGINĂ (după intro, dacă există)
     ------------------------------------------------------------------------ */
  let gata = false;
  function intraInPagina() {
    if (gata) return;
    gata = true;
    // Două cadre de așteptare: browserul desenează întâi starea ascunsă,
    // apoi tranzițiile pornesc lin, fără salt
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        html.classList.remove("asteapta");
        html.classList.add("gata");
      })
    );
  }

  if (html.classList.contains("intro-activ")) {
    window.addEventListener("intro:deschis", intraInPagina, { once: true });
    setTimeout(intraInPagina, 8000);
  } else {
    intraInPagina();
  }

  /* ------------------------------------------------------------------------
     10. SCROLLUL LIN (Lenis)
     ------------------------------------------------------------------------ */
  if (!miscareRedusa && typeof window.Lenis === "function") {
    lenis = new window.Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoRaf: true,
      allowNestedScroll: true,
    });
    if (html.classList.contains("intro-activ")) {
      lenis.stop();
      window.addEventListener("intro:deschis", () => lenis.start(), { once: true });
    }
  }

  // Linkurile #secțiune: scroll lin până la secțiune, sub navigare
  document.addEventListener("click", (eveniment) => {
    const link = eveniment.target.closest('a[href^="#"]');
    if (!link || link.hasAttribute("data-de-completat")) return;
    const id = link.getAttribute("href").slice(1);
    const tinta = id === "acasa" ? document.body : document.getElementById(id);
    if (!tinta || id === "continut") return;
    eveniment.preventDefault();
    inchideMeniul();
    // Titlul secțiunii ajunge la ~110px de sus, sub navigare: sărim peste
    // spațiul de deasupra lui (Lenis ține cont singur de scroll-padding-top).
    const spatiuSus = parseFloat(getComputedStyle(html).scrollPaddingTop) || 0;
    const sus = parseFloat(getComputedStyle(tinta).paddingTop) || 0;
    if (lenis) lenis.scrollTo(id === "acasa" ? 0 : tinta, { offset: sus, duration: 1.6 });
    else window.scrollTo({ top: id === "acasa" ? 0 : tinta.getBoundingClientRect().top + window.scrollY + sus - spatiuSus, behavior: miscareRedusa ? "auto" : "smooth" });
    history.replaceState(null, "", id === "acasa" ? location.pathname : `#${id}`);
  });

  /* ------------------------------------------------------------------------
     11. LA SCROLL: progres, navigare, perspectiva, liniile de timp
     ------------------------------------------------------------------------ */
  const nav = $("#nav");
  const progres = $("#progres");
  const heroText = $("#hero-text");
  const eclipsa = $("#eclipsa");
  const studio = $("#studio");
  const scena = $("#studio-scena");
  // Liniile verticale (parcurs, experiență): fiecare se umple la scroll
  const linii = $$(".experienta").map((bloc) => ({ bloc, umplere: bloc.querySelector(".experienta__linie span") }));
  const indicator = $("#nav-indicator");
  const linkuriNav = $$(".nav__link");
  const linkuriMobil = $$(".nav-mobil li a");
  const sectiuni = SECTIUNI.map((s) => document.getElementById(s.id));

  const limita = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  let activa = -2;

  function mutaIndicatorul(index) {
    if (index === activa) return;
    activa = index;
    linkuriNav.forEach((l, i) => (i === index ? l.setAttribute("aria-current", "location") : l.removeAttribute("aria-current")));
    linkuriMobil.forEach((l, i) => (i === index ? l.setAttribute("aria-current", "location") : l.removeAttribute("aria-current")));
    const link = linkuriNav[index];
    if (!link || !link.offsetParent) {
      indicator.style.setProperty("--o", "0");
      return;
    }
    const li = link.parentElement;
    indicator.style.setProperty("--x", `${li.offsetLeft}px`);
    indicator.style.setProperty("--l", `${li.offsetWidth}px`);
    indicator.style.setProperty("--o", "1");
  }

  function laScroll() {
    const y = window.scrollY;
    const vh = window.innerHeight;
    const maxim = Math.max(1, document.documentElement.scrollHeight - vh);

    progres.style.transform = `scaleX(${(y / maxim).toFixed(4)})`;
    nav.classList.toggle("nav--derulat", y > 20);

    if (!miscareRedusa && y < vh * 1.6) {
      // Textul din hero urcă mai repede și se stinge; eclipsa rămâne în urmă
      heroText.style.transform = `translate3d(0, ${(y * 0.32).toFixed(1)}px, 0)`;
      heroText.style.opacity = String(limita(1 - y / (vh * 0.65)).toFixed(3));
      eclipsa.style.transform = `translateX(-50%) translate3d(0, ${(y * 0.18).toFixed(1)}px, 0)`;

      // Studioul se ridică din perspectivă pe măsură ce intră în ecran
      const sus = scena.getBoundingClientRect().top;
      const p = limita(1 - (sus - vh * 0.1) / (vh * 0.62));
      const usor = 1 - Math.pow(1 - p, 3);
      studio.style.setProperty("--rx", `${(26 * (1 - usor)).toFixed(2)}deg`);
      studio.style.setProperty("--sc", (0.9 + 0.1 * usor).toFixed(4));
    }

    // Liniile verticale se umplu odată cu scrollul
    linii.forEach(({ bloc, umplere }) => {
      if (!umplere || !bloc.offsetParent) return;
      const cadru = bloc.getBoundingClientRect();
      const p = limita((vh * 0.6 - cadru.top) / Math.max(1, cadru.height));
      umplere.style.setProperty("--umplere", p.toFixed(4));
    });

    // Secțiunea activă: ultima al cărei început a trecut de 40% din ecran
    let index = -1;
    sectiuni.forEach((s, i) => {
      if (s && s.getBoundingClientRect().top < vh * 0.4) index = i;
    });
    if (y >= maxim - 4) index = sectiuni.length - 1;
    mutaIndicatorul(index);
  }

  let programat = false;
  const programeaza = () => {
    if (programat) return;
    programat = true;
    requestAnimationFrame(() => {
      programat = false;
      laScroll();
    });
  };
  if (lenis) lenis.on("scroll", programeaza);
  window.addEventListener("scroll", programeaza, { passive: true });
  window.addEventListener("resize", () => {
    activa = -2;
    programeaza();
  });
  laScroll();

  /* ------------------------------------------------------------------------
     12. APARIȚIA LA SCROLL
     ------------------------------------------------------------------------ */
  const deApare = $$("[data-apare], .titlu-split");
  deApare.forEach((element) => {
    // Elementele din aceeași listă apar pe rând (întârziere crescătoare)
    if (element.matches("li[data-apare], .bento > [data-apare]")) {
      const frati = Array.from(element.parentElement.children);
      element.style.setProperty("--i", Math.min(frati.indexOf(element) % 6, 5));
    }
  });

  if ("IntersectionObserver" in window && !miscareRedusa) {
    const observator = new IntersectionObserver(
      (intrari) =>
        intrari.forEach((intrare) => {
          if (!intrare.isIntersecting) return;
          intrare.target.classList.add("vizibil");
          observator.unobserve(intrare.target);
        }),
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );
    deApare.forEach((element) => observator.observe(element));
  } else {
    deApare.forEach((element) => element.classList.add("vizibil"));
  }

  /* ------------------------------------------------------------------------
     13. CIFRELE CARE CRESC, SUBTITRĂRILE, CAPUL DE REDARE
     ------------------------------------------------------------------------ */
  // Bucle care rulează doar cât timp elementul lor se vede
  function candSeVede(element, pornit, oprit) {
    if (!("IntersectionObserver" in window)) return pornit();
    new IntersectionObserver(([intrare]) => (intrare.isIntersecting ? pornit() : oprit && oprit()), { threshold: 0.05 }).observe(element);
  }

  // Capul de redare parcurge timeline-ul studioului, iar timecode-ul curge
  const cap = $("#timeline-cap");
  const pistaV1 = $("#timeline-v1");
  const tcStudio = $("#studio-tc");
  let cadruCap = 0;
  // Cu secvență, o trecere durează cât clipurile (în timp real); altfel 14 s
  const DURATA_BUCLA = segmente.length ? Math.max(4000, durataTotala * 1000) : 14000;
  const latimeTotala = segmente.length ? segmente[segmente.length - 1].sfarsit : 1;
  const t0 = performance.now();

  // Clipul de sub capul de redare se vede pe monitor și pornește de la începutul lui
  const clipuriMonitor = $$(".monitor__clip");
  const clipuriTimeline = $$("#timeline-v1 .timeline__clip");
  const etichetaMonitor = $("#monitor-eticheta");
  let clipActiv = -1;

  function sincronizeaza(video, local, fortat) {
    const d = video.duration;
    if (!d || !Number.isFinite(d)) return;
    // Clipul mai lung decât locul lui pe timeline rulează mai repede, ca să se vadă întreg
    const segment = segmente[clipActiv];
    const ritm = segment && segment.secunde > 0 && d > segment.secunde + 0.05 ? Math.min(2.5, d / segment.secunde) : 1;
    if (Math.abs(video.playbackRate - ritm) > 0.01) video.playbackRate = ritm;
    const tinta = (local * ritm) % d;
    let dif = Math.abs(video.currentTime - tinta);
    dif = Math.min(dif, d - dif); // la reluarea buclei, 0 și finalul sunt vecine
    if (fortat || dif > 0.35) {
      try {
        video.currentTime = tinta;
      } catch (eroare) {
        /* încă se încarcă: se sincronizează la cadrul următor */
      }
    }
  }

  function arataClip(i, local, reda = true) {
    const media = clipuriMonitor[i];
    if (!media) return;
    if (i !== clipActiv) {
      clipuriMonitor.forEach((m, k) => {
        m.classList.toggle("activ", k === i);
        if (k !== i && m.tagName === "VIDEO") m.pause();
      });
      clipuriTimeline.forEach((c, k) => c.classList.toggle("timeline__clip--activ", k === i));
      if (etichetaMonitor) etichetaMonitor.textContent = `${douaCifre(i + 1)} · ${segmente[i].eticheta}`;
      clipActiv = i;
      if (media.tagName === "VIDEO") {
        sincronizeaza(media, local, true);
        if (reda) {
          const promisiune = media.play();
          if (promisiune && promisiune.catch) promisiune.catch(() => {});
        }
      }
    } else if (reda && media.tagName === "VIDEO") {
      sincronizeaza(media, local, false);
    }
  }

  function misca(acum) {
    const p = ((acum - t0) % DURATA_BUCLA) / DURATA_BUCLA;
    cap.style.setProperty("--cap", `${(p * pistaV1.offsetWidth).toFixed(1)}px`);
    tcStudio.textContent = timecode(p * durataTotala * FPS);
    if (segmente.length) {
      const x = p * latimeTotala;
      let i = segmente.findIndex((s) => x < s.sfarsit);
      if (i < 0) i = segmente.length - 1;
      const s = segmente[i];
      arataClip(i, ((x - s.inceput) / s.latime) * s.secunde);
    }
    cadruCap = requestAnimationFrame(misca);
  }
  if (!miscareRedusa)
    candSeVede(
      studio,
      () => {
        if (!cadruCap) cadruCap = requestAnimationFrame(misca);
      },
      () => {
        cancelAnimationFrame(cadruCap);
        cadruCap = 0;
        // Monitorul nu se mai vede: clipurile stau, ca să nu consume degeaba
        clipuriMonitor.forEach((m) => m.tagName === "VIDEO" && m.pause());
        clipActiv = -1;
      }
    );
  else if (segmente.length) arataClip(0, 0, false); // mișcare redusă: primul cadru, oprit

  // Numele uriaș din footer ocupă exact lățimea paginii
  const gigant = $("#subsol-gigant");
  function potrivesteGigantul() {
    gigant.style.fontSize = "100px";
    const latime = gigant.parentElement.clientWidth - parseFloat(getComputedStyle(gigant.parentElement).paddingLeft) * 2;
    gigant.style.fontSize = `${Math.min(220, (100 * latime) / Math.max(1, gigant.scrollWidth)).toFixed(1)}px`;
  }
  potrivesteGigantul();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(potrivesteGigantul);
  window.addEventListener("resize", potrivesteGigantul);

  /* ------------------------------------------------------------------------
     14. LUMINA DE SUB CURSOR (doar cu mouse)
     ------------------------------------------------------------------------ */
  if (mouse && !miscareRedusa) {
    document.addEventListener(
      "pointermove",
      (eveniment) => {
        const element = eveniment.target.closest && eveniment.target.closest(".lumina-cursor");
        if (!element) return;
        const cadru = element.getBoundingClientRect();
        element.style.setProperty("--mx", `${(eveniment.clientX - cadru.left).toFixed(0)}px`);
        element.style.setProperty("--my", `${(eveniment.clientY - cadru.top).toFixed(0)}px`);
      },
      { passive: true }
    );
  }
})();
