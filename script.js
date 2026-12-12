const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("is-open", !open);
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".project-card");
filters.forEach(button => button.addEventListener("click", () => {
  const selected = button.dataset.filter;
  filters.forEach(item => {
    const active = item === button;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  cards.forEach(card => { card.hidden = selected !== "all" && card.dataset.category !== selected; });
}));

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

/* Přepínání vzhledu */
const themeButton = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("pixelforge-theme");
if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";
if (themeButton) themeButton.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  if (!dark) delete document.documentElement.dataset.theme;
  localStorage.setItem("pixelforge-theme", dark ? "dark" : "light");
  themeButton.setAttribute("aria-pressed", String(dark));
});

/* Kompletní lokalizace rozhraní CZ / EN */
const translations = {
  cs: {
    navProjects:"Projekty",navFocus:"Zaměření",navServices:"Služby",navStudio:"Studio",navContact:"Kontakt",
    heroTitle:"Nápady měníme<br><span>v digitální realitu.</span>",
    heroLead:"Tvoříme weby, aplikace, hry a digitální zážitky. PIXELFORGE je nezávislé studio postavené na zvědavosti, kreativitě a chuti posouvat vlastní schopnosti.",
    heroProjects:"Prohlédnout projekty",heroAbout:"Poznat studio",
    projectsEyebrow:"01 / VÝBĚR PRÁCE",projectsTitle:"Projekty, které<br>vznikají z nápadů.",projectsIntro:"Přehled vlastních projektů z oblasti vzdělávání, her a digitálních produktů.",
    focusEyebrow:"02 / CO DĚLÁME",focusTitle:"Od prvního náčrtu<br>po funkční produkt.",focusIntro:"Propojujeme technické přemýšlení s vizuální tvorbou. Každý projekt je příležitostí něco nového vyzkoušet.",
    servicesEyebrow:"03 / SLUŽBY A CENÍK",servicesTitle:"Digitální řešení<br>podle tvých potřeb.",servicesIntro:"Přehled oblastí, kterým se věnuji. Uvedené ceny jsou orientační a konečná nabídka závisí na rozsahu zadání.",
    serviceWeb:"Tvorba webových stránek",serviceWebDesc:"Moderní responzivní prezentace, osobní weby a menší firemní stránky.",
    serviceGraphic:"Grafický design",serviceGraphicDesc:"Loga, jednoduché vizuální identity, bannery a digitální grafika.",
    serviceUi:"UI / UX návrhy",serviceUiDesc:"Návrhy obrazovek a přehledných rozhraní pro weby a aplikace.",
    serviceApps:"Návrh aplikací",serviceAppsDesc:"Koncepty, prototypy a rozhraní menších digitálních aplikací.",
    from:"Orientačně od",askService:"Nezávazně poptat",pricingNote:"Ceny jsou pouze orientační příklady, nikoli závazná nabídka. Každé zadání se posuzuje individuálně.",
    aboutEyebrow:"04 / O STUDIU",aboutTitle:"Malé studio.<br>Velké nápady.",aboutLead:"PIXELFORGE je nezávislý tvůrčí projekt zaměřený na technologie, programování a digitální design.",
    aboutText:"Vzniká z chuti převádět nápady do funkčních podob, experimentovat s novými nástroji a neustále se zlepšovat. Důležitý je pro nás celý proces – od prvotní myšlenky přes návrh až po výsledek, který si lze skutečně vyzkoušet.",
    contactEyebrow:"05 / KONTAKT",contactTitle:"Máš nápad?<br><span>Pojďme ho rozvíjet.</span>",contactIntro:"Pro dotazy a zprávy můžeš využít e-mail.",
    formTitle:"Nezávazná poptávka",formIntro:"Popiš svůj nápad. Připravím návrh dalšího postupu.",formType:"Typ projektu",formChoose:"Vyber typ projektu",
    formWeb:"Webové stránky",formGraphic:"Grafický design",formUi:"UI / UX návrh",formApp:"Aplikace",formOther:"Jiné",
    formName:"Jméno nebo název projektu",formEmail:"Kontaktní e-mail",formDetails:"Popis projektu a požadavků",formSend:"Odeslat zprávu",
    formNote:"Zpráva se bezpečně odešle přes PIXELFORGE Mail. Tvůj e-mail použijeme pouze pro odpověď.",
    formSending:"Odesílám zprávu…",formSuccess:"Zpráva byla úspěšně odeslána. Děkuji za kontakt!",formFailed:"Zprávu se nepodařilo odeslat. Zkus to prosím znovu za chvíli.",
    footerText:"Nezávislá digitální tvorba.",backTop:"Zpět nahoru ↑",
    placeholderName:"Např. nový web",placeholderDetails:"Co by měl projekt umět a jak by měl vypadat?",
    formError:"Vyplň prosím všechna pole správně.",formReady:"Otevírám e-mailový program…",
    heroBottom:"Digitální tvorba · Vývoj · Design",artLabel:"MYŠLENKA<br>→ REALIZACE",
    filterAll:"Vše",filterApps:"Aplikace",filterGames:"Hry",filterWeb:"Webové projekty",
    tagEducation:"VZDĚLÁVÁNÍ",tagStudora:"Učení, které dává smysl.",studoraType:"Vzdělávací platforma",studoraDesc:"Platforma zaměřená na interaktivnější a přístupnější způsob učení.",
    tagGames:"VÝVOJ HER",tagHockey:"Rychlost. Přesnost. Hra.",hockeyType:"3D sportovní hra",hockeyDesc:"Herní projekt s trojrozměrným hokejovým prostředím a důrazem na hratelnost.",
    tagSimulation:"SIMULACE",tagFood:"Vlastní podnik. Vlastní pravidla.",foodType:"3D podnikatelská simulace",foodDesc:"Simulace přípravy jídla, provozu stánku a postupného rozvoje vlastního podniku.",
    tagDigital:"DIGITÁLNÍ PRODUKT",tagPrice:"Najít. Porovnat. Rozhodnout.",priceType:"Porovnávání cen",priceDesc:"Projekt zaměřený na vyhledávání produktů a porovnávání nabídek.",
    visitProject:"Navštívit projekt",projectNote:"Zobrazené projekty jsou nezávislé vývojové projekty. Jejich dostupnost a funkce se mohou v průběhu vývoje měnit.",
    focusWeb:"Webový vývoj",focusWebDesc:"Responzivní weby a digitální prezentace.",focusApp:"Návrh aplikací",focusAppDesc:"Rozhraní, uživatelská zkušenost a koncepty aplikací.",
    focusGraphic:"Grafický design",focusGraphicDesc:"Loga, ikony, vizuální identita a digitální grafika.",focusGames:"Vývoj her",focusGamesDesc:"Herní koncepty, prototypy a interaktivní světy.",
    principle1:"01 — Zvědavost",principle2:"02 — Tvořivost",principle3:"03 — Neustálé zlepšování",
  },
  en: {
    navProjects:"Projects",navFocus:"What I do",navServices:"Services",navStudio:"Studio",navContact:"Contact",
    heroTitle:"Turning ideas<br><span>into digital reality.</span>",
    heroLead:"I create websites, apps, games and digital experiences. PIXELFORGE is an independent creative studio built on curiosity, creativity and the drive to keep improving.",
    heroProjects:"Explore projects",heroAbout:"About the studio",
    projectsEyebrow:"01 / SELECTED WORK",projectsTitle:"Projects born<br>from ideas.",projectsIntro:"A selection of independent projects in education, games and digital products.",
    focusEyebrow:"02 / WHAT I DO",focusTitle:"From first sketch<br>to working product.",focusIntro:"I combine technical thinking with visual creativity. Every project is a chance to explore something new.",
    servicesEyebrow:"03 / SERVICES & PRICING",servicesTitle:"Digital solutions<br>built around your needs.",servicesIntro:"An overview of the areas I work in. Prices are indicative; the final quote depends on the project scope.",
    serviceWeb:"Website development",serviceWebDesc:"Modern responsive presentations, personal websites and smaller business websites.",
    serviceGraphic:"Graphic design",serviceGraphicDesc:"Logos, simple visual identities, banners and digital graphics.",
    serviceUi:"UI / UX design",serviceUiDesc:"Screen designs and clear interfaces for websites and applications.",
    serviceApps:"App design",serviceAppsDesc:"Concepts, prototypes and interfaces for smaller digital applications.",
    from:"Indicative starting price",askService:"Request a quote",pricingNote:"Prices are indicative examples, not a binding offer. Every request is assessed individually.",
    aboutEyebrow:"04 / ABOUT THE STUDIO",aboutTitle:"Small studio.<br>Big ideas.",aboutLead:"PIXELFORGE is an independent creative project focused on technology, programming and digital design.",
    aboutText:"It is driven by the desire to turn ideas into working experiences, experiment with new tools and keep improving. The whole process matters – from the first thought and design to a result people can actually try.",
    contactEyebrow:"05 / CONTACT",contactTitle:"Have an idea?<br><span>Let's develop it.</span>",contactIntro:"For questions and messages, you can use email.",
    formTitle:"Project enquiry",formIntro:"Describe your idea and I will prepare a suggested next step.",formType:"Project type",formChoose:"Choose a project type",
    formWeb:"Website",formGraphic:"Graphic design",formUi:"UI / UX design",formApp:"Application",formOther:"Other",
    formName:"Your name or project name",formEmail:"Contact email",formDetails:"Project description and requirements",formSend:"Send message",
    formNote:"Your message is sent securely through PIXELFORGE Mail. Your email is used only so we can reply.",
    formSending:"Sending your message…",formSuccess:"Your message was sent successfully. Thank you for getting in touch!",formFailed:"Your message could not be sent. Please try again in a moment.",
    footerText:"Independent digital creation.",backTop:"Back to top ↑",
    placeholderName:"e.g. a new website",placeholderDetails:"What should the project do and look like?",
    formError:"Please complete all fields correctly.",formReady:"Opening your email app…",
    heroBottom:"Digital creation · Development · Design",artLabel:"IDEA<br>→ REALIZATION",
    filterAll:"All",filterApps:"Apps",filterGames:"Games",filterWeb:"Web projects",
    tagEducation:"EDUCATION",tagStudora:"Learning that makes sense.",studoraType:"Learning platform",studoraDesc:"A platform focused on a more interactive and accessible way to learn.",
    tagGames:"GAME DEVELOPMENT",tagHockey:"Speed. Precision. Play.",hockeyType:"3D sports game",hockeyDesc:"A game project with a three-dimensional hockey environment and a focus on gameplay.",
    tagSimulation:"SIMULATION",tagFood:"Your business. Your rules.",foodType:"3D business simulation",foodDesc:"A simulation of food preparation, stall management and growing your own business.",
    tagDigital:"DIGITAL PRODUCT",tagPrice:"Find. Compare. Decide.",priceType:"Price comparison",priceDesc:"A project focused on product discovery and comparing offers.",
    visitProject:"Visit project",projectNote:"The projects shown are independent development projects. Their availability and features may change during development.",
    focusWeb:"Web development",focusWebDesc:"Responsive websites and digital presentations.",focusApp:"App design",focusAppDesc:"Interfaces, user experience and application concepts.",
    focusGraphic:"Graphic design",focusGraphicDesc:"Logos, icons, visual identity and digital graphics.",focusGames:"Game development",focusGamesDesc:"Game concepts, prototypes and interactive worlds.",
    principle1:"01 — Curiosity",principle2:"02 — Creativity",principle3:"03 — Continuous improvement",
  }
};

function setLanguage(lang) {
  const dictionary = translations[lang] || translations.cs;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.innerHTML = dictionary[key];
  });
  document.querySelectorAll(".language-button").forEach(button => {
    const active = button.dataset.lang === lang;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-placeholder-cs]").forEach(element => {
    element.placeholder = lang === "en" ? element.dataset.placeholderEn : element.dataset.placeholderCs;
  });
  document.querySelectorAll("option[data-value-en]").forEach(option => {
    option.value = lang === "en" ? option.dataset.valueEn : option.dataset.valueCs;
  });
  localStorage.setItem("pixelforge-language", lang);
}
document.querySelectorAll(".language-button").forEach(button => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});
setLanguage(localStorage.getItem("pixelforge-language") || "cs");

/* Odeslání poptávky přes Cloudflare Worker a Gmail API. */
const inquiryForm = document.querySelector("#inquiry-form");
if (inquiryForm) inquiryForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!inquiryForm.reportValidity()) return;

  const data = new FormData(inquiryForm);
  const lang = document.documentElement.lang === "en" ? "en" : "cs";
  const dictionary = translations[lang];
  const typeOption = inquiryForm.elements.type.selectedOptions[0];
  const type = lang === "en"
    ? (typeOption.dataset.valueEn || typeOption.textContent.trim())
    : (typeOption.dataset.valueCs || typeOption.textContent.trim());
  const subject = lang === "en" ? "PIXELFORGE project enquiry" : "Poptávka projektu PIXELFORGE";
  const message = lang === "en"
    ? `Project type: ${type}\nName / project: ${data.get("name")}\n\nDescription:\n${data.get("details")}`
    : `Typ projektu: ${type}\nJméno / projekt: ${data.get("name")}\n\nPopis:\n${data.get("details")}`;
  const submitButton = inquiryForm.querySelector('button[type="submit"]');
  const buttonLabel = submitButton ? submitButton.querySelector("span") : null;
  const status = document.querySelector("#form-status");

  if (submitButton) submitButton.disabled = true;
  if (buttonLabel) buttonLabel.textContent = dictionary.formSending;
  if (status) {
    status.textContent = dictionary.formSending;
    status.classList.remove("is-success", "is-error");
  }

  try {
    const response = await fetch("https://pixelforge-mail.sds-0a7.workers.dev/send", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        name: String(data.get("name") || "").trim(),
        email: String(data.get("email") || "").trim(),
        subject,
        message,
        website: ""
      })
    });

    const responseText = await response.text();
    let result = null;
    try { result = responseText ? JSON.parse(responseText) : null; } catch (_) { /* handled below */ }
    if (!response.ok || (result && typeof result === "object" && result.error)) {
      throw new Error("Request failed");
    }

    if (status) {
      status.textContent = dictionary.formSuccess;
      status.classList.add("is-success");
      status.classList.remove("is-error");
    }
    inquiryForm.reset();
  } catch (error) {
    if (status) {
      status.textContent = dictionary.formFailed;
      status.classList.add("is-error");
      status.classList.remove("is-success");
    }
  } finally {
    if (submitButton) submitButton.disabled = false;
    if (buttonLabel) buttonLabel.textContent = dictionary.formSend;
  }
});

/* Blokování běžného označování a kopírování textu. */
["copy", "cut", "contextmenu", "dragstart"].forEach(eventName => {
  document.addEventListener(eventName, event => event.preventDefault());
});
document.addEventListener("keydown", event => {
  const key = event.key.toLowerCase();
  if ((event.ctrlKey || event.metaKey) && ["c", "x"].includes(key)) event.preventDefault();
});
