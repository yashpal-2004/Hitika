// Personalize this little birthday surprise here.
const birthdayConfig = {
  girlfriendName: "Hitika",
  yourName: "Yash",
  birthday: { year: 2026, month: 12, day: 1 }, // Month is 1–12.
  photos: {
    hero: "1.jpeg",
    memories: ["2.jpeg", "3.jpeg", "4.jpeg", "5.jpeg"]
  },
  photoPositions: {
    hero: "center 38%",
    memories: ["center 52%", "center 5%", "center 20%", "center 42%"]
  },
  memories: [
    { title: "PHOOLON KE BEECH", description: "Yeh yellow outfit, haathon ki mehndi, aur tum—photo mein nazar sabse pehle tum par hi jaati hai.", label: "01 · YELLOW & FLOWERS" },
    { title: "PINK WAALI PHOTO", description: "Pink suit mein tum, mehndi wale haath, aur yeh chhota sa candid moment. Bahut pyaari lag rahi hai.", label: "02 · PINK & MEHNDI" },
    { title: "GOLDEN HOUR", description: "Sheeshe ke us paar shaam ki roshni, aur idhar meri favourite baby. Is photo ka rang hi alag hai.", label: "03 · OUT & ABOUT" },
    { title: "SIRF HUM DONO", description: "Yeh wali photo dekh ke bas smile aa jaati hai. Tu, main, aur humara apna yeh moment.", label: "04 · JUST US" }
  ],
  letter: `Happy Birthday, my love.\n\nI don't think words will ever be enough to explain how special you are to me. But today, I just want you to know that I'm grateful for you, for your smile, for your presence, and for all the little things that make you who you are.\n\nI hope this new year of your life brings you endless happiness, beautiful surprises, opportunities, and everything your heart wishes for.\n\nKeep smiling, keep being yourself, and never forget how special you are.\n\nYou deserve all the good things in this world.\n\nHappy Birthday, once again.`
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const iconIds = ["heart", "spark", "star", "arrow-up-right", "arrow-down-right", "arrow-down", "arrow-up", "smile", "laugh", "flower", "envelope", "sun", "hand-heart", "music", "moon", "home-heart", "face-smile", "caring", "laugh-lines", "sparkle-path", "mirror", "two-hearts"];
function iconMarkup(name) {
  const id = iconIds.find(icon => name.split(/\s+/).includes(`icon-${icon}`));
  return id ? `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><use href="#i-${id}"></use></svg>` : "";
}
function renderIcons(root = document) {
  $$(".icon", root).forEach(element => {
    if (!element.querySelector("svg")) element.innerHTML = iconMarkup(element.className.baseVal || element.className);
  });
}

function applyPersonalization() {
  document.title = `For ${birthdayConfig.girlfriendName}, with all my love`;
  const description = $("meta[name='description']");
  if (description) description.content = `A little corner of the internet, made especially for ${birthdayConfig.girlfriendName}.`;

  $(".brand").setAttribute("aria-label", `For ${birthdayConfig.girlfriendName}, home`);
  $(".baked-note").innerHTML = `MADE<br>WITH LOVE <span class="icon icon-heart" aria-hidden="true"></span>`;
  $(".letter-topline span").textContent = `FOR ${birthdayConfig.girlfriendName.toUpperCase()}, WITH LOVE`;
  $(".letter-content").setAttribute("aria-label", `A birthday letter from ${birthdayConfig.yourName}`);
  $(".letter-bottomline span:first-child").textContent = `WITH LOVE, ${birthdayConfig.yourName.toUpperCase()}`;
  $(".footer-bottom p").innerHTML = `Happy Birthday, ${birthdayConfig.girlfriendName}, my favourite person <span class="icon icon-heart" aria-hidden="true"></span>`;

  const heroSlot = $("[data-photo='hero']");
  setPhoto(heroSlot, birthdayConfig.photos.hero, birthdayConfig.photoPositions.hero);

  $$("[data-photo^='memory-']").forEach((slot, index) => {
    const memory = birthdayConfig.memories[index];
    setPhoto(slot, birthdayConfig.photos.memories[index], birthdayConfig.photoPositions.memories[index]);
    if (!memory) return;
    const card = slot.closest(".memory-card");
    $(".memory-meta span", card).textContent = memory.label;
    $("h3", card).textContent = memory.title;
    $("p", card).textContent = memory.description;
  });

  const letter = $("#letter-content");
  const parts = birthdayConfig.letter.split(/\n\s*\n/).filter(Boolean);
  parts[0] = `Happy Birthday, ${birthdayConfig.girlfriendName}, my love.`;
  letter.replaceChildren(...parts.map((part, index) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = part;
    if (index === parts.length - 1) paragraph.classList.add("signoff");
    return paragraph;
  }), Object.assign(document.createElement("p"), { className: "signoff", textContent: `With all my love,\n${birthdayConfig.yourName}` }));
}

function setPhoto(slot, url, position = "center") {
  if (!slot || typeof url !== "string" || !url.trim()) return;
  const image = new Image();
  image.onload = () => {
    slot.style.backgroundImage = `url("${url.replace(/["\\]/g, "\\$&")}")`;
    slot.style.backgroundPosition = position;
    slot.classList.add("has-photo");
  };
  image.onerror = () => slot.classList.remove("has-photo");
  image.src = url.trim();
}

function setupNavigation() {
  const toggle = $(".menu-toggle");
  const nav = $("#main-nav");
  const closeMenu = () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  };
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("open", open);
  });
  $$("a", nav).forEach(link => link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    closeMenu();
    target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }));
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
}

function setupLetter() {
  const button = $("#letter-toggle");
  const card = $("#letter-card");
  const content = $("#letter-content");
  const envelope = $(".envelope-art");
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    card.classList.toggle("open", open);
    content.hidden = !open;
    envelope.hidden = open;
    button.innerHTML = open ? `CLOSE LETTER <span class="icon icon-arrow-up" aria-hidden="true">${iconMarkup("icon-arrow-up")}</span>` : `OPEN YOUR LETTER <span class="icon icon-arrow-down" aria-hidden="true">${iconMarkup("icon-arrow-down")}</span>`;
  });
}

function setupWish() {
  const button = $("#wish-button");
  const result = $("#wish-result");
  const art = $(".wish-art");
  const layer = $(".confetti-layer");
  let wished = false;
  button.addEventListener("click", () => {
    if (wished) {
      layer.replaceChildren();
      result.hidden = true;
      button.innerHTML = `MAKE A WISH <span class="icon icon-star" aria-hidden="true">${iconMarkup("icon-star")}</span>`;
      button.disabled = false;
      wished = false;
      return;
    }
    wished = true;
    result.hidden = false;
    button.innerHTML = `WISH MADE <span class="icon icon-heart" aria-hidden="true">${iconMarkup("icon-heart")}</span>`;
    button.setAttribute("aria-pressed", "true");
    art.classList.remove("celebrate");
    void art.offsetWidth;
    art.classList.add("celebrate");
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) launchConfetti(layer);
  });
}

function launchConfetti(layer) {
  const colors = ["#FF8959", "#FFE21C", "#FFF7F0", "#351E1E", "#fff"];
  const pieces = Array.from({ length: 75 }, (_, index) => {
    const piece = document.createElement("i");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[index % colors.length];
    piece.style.setProperty("--fall", `${1.7 + Math.random() * 1.4}s`);
    piece.style.setProperty("--turn", `${Math.round(Math.random() * 180)}deg`);
    piece.style.setProperty("--drift", `${Math.round(Math.random() * 160 - 80)}px`);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
    return piece;
  });
  layer.replaceChildren(...pieces);
}

function setupReveals() {
  const elements = $$(".reveal");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach(element => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  elements.forEach(element => observer.observe(element));
}

applyPersonalization();
renderIcons();
setupNavigation();
setupLetter();
setupWish();
setupReveals();
