const countries = [
  {
    name: "India",
    flag: "🇮🇳",
    lead: "Taj_Mahal",
    desc: "India is a country where ancient faith, imperial ambition, colourful festivals and everyday life exist side by side.",
    unesco: [
      { n: "Taj Mahal", w: "Taj_Mahal", p: "Agra, Uttar Pradesh", y: "1983",
        b: "The Taj Mahal changes with the light. At sunrise its marble can appear soft pink, while at sunset it becomes warm gold.",
        u: "Emperor Shah Jahan built the Taj Mahal in memory of his wife Mumtaz Mahal.",
        c: "It combines Persian, Islamic and Indian design traditions." },
      { n: "Red Fort Complex", w: "Red_Fort", p: "Delhi", y: "2007",
        b: "The Red Fort rises above Old Delhi with massive red sandstone walls and grand gates.",
        u: "Built by Emperor Shah Jahan, it served as the main residence of Mughal emperors.",
        c: "Every year on Independence Day, India’s Prime Minister raises the national flag here." },
      { n: "Qutb Minar", w: "Qutb_Minar", p: "Delhi", y: "1993",
        b: "The Qutb Minar is a tall tower of red sandstone and marble rising into the Delhi sky.",
        u: "Construction began in the late twelfth century during the Delhi Sultanate.",
        c: "The nearby Iron Pillar has resisted major rust for more than 1,500 years." },
      { n: "Hampi", w: "Hampi", p: "Karnataka", y: "1986",
        b: "Hampi feels like a city built by giants, with enormous boulders, temples and river views.",
        u: "It was the capital of the Vijayanagara Empire.",
        c: "The stone chariot at the Vittala Temple is one of India’s most famous monuments." }
    ],
    famous: [
      { n: "Golden Temple", w: "Golden_Temple", p: "Amritsar, Punjab",
        b: "The Golden Temple appears to float above the sacred Amrit Sarovar pool.",
        u: "It is the holiest gurdwara of Sikhism and a living centre of prayer and service.",
        c: "Its langar serves free meals to thousands of visitors every day." },
      { n: "Gateway of India", w: "Gateway_of_India", p: "Mumbai, Maharashtra",
        b: "The Gateway of India stands beside the Arabian Sea with boats passing in front of it.",
        u: "It was built to commemorate the 1911 visit of King George V.",
        c: "Its Indo-Saracenic design combines Islamic arches, Gujarati decoration and European planning." },
      { n: "India Gate", w: "India_Gate", p: "New Delhi",
        b: "India Gate is a huge stone arch surrounded by lawns, fountains and evening lights.",
        u: "It commemorates Indian soldiers who died during the First World War.",
        c: "The names of thousands of soldiers are carved into its walls." },
      { n: "Meenakshi Amman Temple", w: "Meenakshi_Temple", p: "Madurai, Tamil Nadu",
        b: "The temple’s towering gopurams are covered in thousands of painted gods and mythical beings.",
        u: "It is one of the most important living temples of South India.",
        c: "The Hall of Thousand Pillars is famous for its carved stone columns." }
    ]
  },
  {
    name: "China",
    flag: "🇨🇳",
    lead: "Great_Wall_of_China",
    desc: "China’s heritage stretches from imperial palaces and sacred mountains to desert fortresses and ancient cities.",
    unesco: [
      { n: "Great Wall of China", w: "Great_Wall_of_China", p: "Northern China", y: "1987",
        b: "The Great Wall rises and falls with the mountains, disappearing into mist and reappearing on distant ridges.",
        u: "It was built and repaired by different dynasties over many centuries.",
        c: "Watchtowers were used for signals, shelter and defence." },
      { n: "Forbidden City", w: "Forbidden_City", p: "Beijing", y: "1987",
        b: "The Forbidden City is a world of red walls, golden roofs and vast courtyards.",
        u: "For nearly five hundred years, it was the imperial palace of the Ming and Qing dynasties.",
        c: "Yellow roof tiles represented the emperor’s power." },
      { n: "Terracotta Army", w: "Terracotta_Army", p: "Xi'an, Shaanxi", y: "1987",
        b: "Rows of life-size clay soldiers stand in underground pits as if waiting for an order.",
        u: "The army was created for Qin Shi Huang, the first emperor of China.",
        c: "Each soldier has different facial features and details." },
      { n: "Temple of Heaven", w: "Temple_of_Heaven", p: "Beijing", y: "1998",
        b: "The Temple of Heaven rises in layers of blue tile, red wood and white marble.",
        u: "Emperors came here to pray for good harvests.",
        c: "Its circular roof reflects the ancient belief that heaven was round." }
    ],
    famous: [
      { n: "The Bund", w: "The_Bund", p: "Shanghai",
        b: "The Bund is Shanghai’s most cinematic waterfront, with historic buildings facing futuristic towers.",
        u: "It was the centre of Shanghai’s international trade in the early twentieth century.",
        c: "Old stone architecture and glass skyscrapers create the feeling of two cities facing each other." },
      { n: "Yu Garden", w: "Yu_Garden", p: "Shanghai",
        b: "Yu Garden is a small world of ponds, rockeries, pavilions and winding paths.",
        u: "Built during the Ming dynasty, it was designed as a private retreat.",
        c: "Zigzag bridges, dragon walls and moon gates control views and movement." },
      { n: "Tiananmen Square", w: "Tiananmen_Square", p: "Beijing",
        b: "Tiananmen Square is enormous, open and formal, framed by important national buildings.",
        u: "It connects imperial heritage with the political life of the modern capital.",
        c: "Nearby landmarks include the National Museum of China and the Great Hall of the People." },
      { n: "Tian Tan Buddha", w: "Tian_Tan_Buddha", p: "Lantau Island, Hong Kong",
        b: "The Tian Tan Buddha sits high above green mountains and the sea.",
        u: "Completed in 1993, it is one of the largest outdoor seated bronze Buddhas in the world.",
        c: "The raised right hand represents protection and blessing." }
    ]
  },
  {
    name: "Egypt",
    flag: "🇪🇬",
    lead: "Giza_pyramid_complex",
    desc: "Egypt is a country where the past does not feel distant. Pyramids rise beside modern cities and temples line the Nile.",
    unesco: [
      { n: "Pyramids of Giza", w: "Giza_pyramid_complex", p: "Giza, near Cairo", y: "1979",
        b: "The Pyramids of Giza rise from the desert with an almost impossible sense of scale.",
        u: "The Great Pyramid was built for Pharaoh Khufu more than 4,500 years ago.",
        c: "Their construction required advanced knowledge of mathematics, engineering and astronomy." },
      { n: "Karnak Temple", w: "Karnak", p: "Luxor", y: "1979",
        b: "Karnak feels like a stone forest, with huge columns covered in carvings.",
        u: "It was expanded over roughly 2,000 years.",
        c: "The Hypostyle Hall contains 134 enormous columns." },
      { n: "Abu Simbel", w: "Abu_Simbel_temples", p: "Aswan Governorate", y: "1979",
        b: "Abu Simbel is carved directly into a cliff beside Lake Nasser.",
        u: "It was built to honour Ramesses II and display his power.",
        c: "Twice a year, sunlight reaches deep into the inner sanctuary." },
      { n: "Valley of the Kings", w: "Valley_of_the_Kings", p: "Luxor", y: "1979",
        b: "The Valley of the Kings looks like a quiet desert valley, but beneath its cliffs lie hidden tombs.",
        u: "New Kingdom pharaohs were buried here, including Tutankhamun.",
        c: "Tutankhamun’s tomb was discovered almost intact in 1922." }
    ],
    famous: [
      { n: "Citadel of Qaitbay", w: "Citadel_of_Qaitbay", p: "Alexandria",
        b: "The Citadel of Qaitbay stands beside the Mediterranean Sea.",
        u: "It was built in the fifteenth century to defend Alexandria’s harbour.",
        c: "Some stones from the ancient Lighthouse of Alexandria are believed to have been reused." },
      { n: "Bibliotheca Alexandrina", w: "Bibliotheca_Alexandrina", p: "Alexandria",
        b: "The library looks like a giant tilted disc rising beside the sea.",
        u: "It honours the ancient Library of Alexandria.",
        c: "Its curved wall is carved with characters from many alphabets." },
      { n: "Egyptian Museum", w: "Egyptian_Museum", p: "Cairo",
        b: "The Egyptian Museum is a grand pink building facing Tahrir Square.",
        u: "It holds one of the world’s most important collections of ancient Egyptian artefacts.",
        c: "Statues, papyri, jewellery and coffins reveal ancient Egyptian beliefs." },
      { n: "Montaza Palace", w: "Montaza_Palace", p: "Alexandria",
        b: "Montaza Palace sits among gardens, palm trees and cliffs above the Mediterranean.",
        u: "It was built in 1892 by Khedive Abbas II.",
        c: "Its architecture blends Ottoman, Islamic and Florentine influences." }
    ]
  },
  {
    name: "Italy",
    flag: "🇮🇹",
    lead: "Colosseum",
    desc: "Italy feels like an open-air museum, with Roman ruins, Renaissance art, canals and volcanic landscapes.",
    unesco: [
      { n: "Colosseum", w: "Colosseum", p: "Rome", y: "1980",
        b: "The Colosseum is a giant circle of stone arches rising above modern Rome.",
        u: "Completed in 80 AD, it was Rome’s great amphitheatre.",
        c: "Its design shows Roman mastery of concrete, arches and crowd control." },
      { n: "Venice and its Lagoon", w: "Venice", p: "Veneto", y: "1987",
        b: "Venice is a city of water, reflections and silence.",
        u: "Built across more than 100 islands, Venice became a great maritime power.",
        c: "Gothic palaces, Byzantine mosaics and Murano glass belong to its identity." },
      { n: "Pompeii", w: "Pompeii", p: "Campania", y: "1997",
        b: "Pompeii is a Roman city frozen in time beneath the shadow of Mount Vesuvius.",
        u: "In 79 AD, the eruption of Vesuvius buried the city under volcanic ash.",
        c: "Mosaics, frescoes and graffiti reveal ordinary life in an ancient empire." },
      { n: "Historic Centre of Florence", w: "Historic_Centre_of_Florence", p: "Tuscany", y: "1982",
        b: "Florence is defined by red-tiled roofs and the enormous dome of its cathedral.",
        u: "Florence was the birthplace of the Renaissance.",
        c: "The Uffizi Gallery and Florence Cathedral hold major artistic treasures." }
    ],
    famous: [
      { n: "Milan Cathedral", w: "Milan_Cathedral", p: "Milan, Lombardy",
        b: "Milan Cathedral looks like a forest of marble spires.",
        u: "It is one of the largest Gothic cathedrals in the world.",
        c: "Visitors can walk on the rooftop among the spires." },
      { n: "Sforza Castle", w: "Sforza_Castle", p: "Milan, Lombardy",
        b: "Sforza Castle is a massive red-brick fortress surrounded by gardens.",
        u: "It later became the residence of the ruling Sforza family.",
        c: "Its museums contain sculpture, paintings and archaeological objects." },
      { n: "Mount Vesuvius", w: "Mount_Vesuvius", p: "Campania",
        b: "Mount Vesuvius rises above the Bay of Naples.",
        u: "In 79 AD, it erupted violently and buried Pompeii and Herculaneum.",
        c: "Visitors can walk to the crater rim." },
      { n: "Blue Grotto", w: "Blue_Grotto_(Capri)", p: "Capri, Campania",
        b: "The Blue Grotto is a sea cave where sunlight turns the water brilliant blue.",
        u: "The cave has been known since Roman times.",
        c: "Small rowing boats carry visitors through a narrow entrance." }
    ]
  },
  {
    name: "Japan",
    flag: "🇯🇵",
    lead: "Fushimi_Inari-taisha",
    desc: "Japan balances ancient tradition with futuristic cities, wooden temples, quiet gardens and neon streets.",
    unesco: [
      { n: "Itsukushima Shrine", w: "Itsukushima_Shrine", p: "Miyajima, Hiroshima", y: "1996",
        b: "At high tide, the famous red torii gate appears to stand in the sea.",
        u: "The shrine was built to respect the sacred island of Miyajima.",
        c: "The floating gate represents the Shinto belief that nature can be sacred." },
      { n: "Historic Monuments of Ancient Kyoto", w: "Historic_Monuments_of_Ancient_Kyoto", p: "Kyoto", y: "1994",
        b: "Kyoto is a city of wooden temples, stone paths and quiet gardens.",
        u: "Kyoto served as Japan’s capital for more than a thousand years.",
        c: "Kinkaku-ji reflects in its pond, while Fushimi Inari’s red gates climb into the forest." },
      { n: "Himeji Castle", w: "Himeji_Castle", p: "Himeji, Hyogo", y: "1993",
        b: "Himeji Castle looks like a white bird preparing to fly.",
        u: "Known as the White Heron Castle, it is one of Japan’s finest surviving castles.",
        c: "Its complex layout was designed for defence." },
      { n: "Shiretoko", w: "Shiretoko_National_Park", p: "Hokkaido", y: "2005",
        b: "Shiretoko is a wild peninsula where forests meet the sea.",
        u: "It is home to brown bears, deer, foxes and many marine species.",
        c: "It represents Japan’s natural heritage and untouched wilderness." }
    ],
    famous: [
      { n: "Fushimi Inari Shrine", w: "Fushimi_Inari-taisha", p: "Kyoto",
        b: "Thousands of bright red torii gates create tunnels through the forest.",
        u: "It is dedicated to Inari, the Shinto god of rice and prosperity.",
        c: "Many gates were donated by individuals and companies." },
      { n: "Tokyo Tower", w: "Tokyo_Tower", p: "Tokyo",
        b: "Tokyo Tower rises above the city in white and orange.",
        u: "Completed in 1958, it became a symbol of Japan’s recovery.",
        c: "Its design was inspired by the Eiffel Tower." },
      { n: "Arashiyama Bamboo Grove", w: "Arashiyama", p: "Kyoto",
        b: "Tall green bamboo stalks rise on both sides of narrow walking paths.",
        u: "The grove lies in western Kyoto.",
        c: "Wind moves through the bamboo, creating a soft rustling sound." },
      { n: "Senso-ji Temple", w: "Sensō-ji", p: "Tokyo",
        b: "Senso-ji is Tokyo’s oldest temple, marked by a huge red lantern.",
        u: "Founded in the seventh century, it has survived fires and war.",
        c: "The nearby Nakamise street sells traditional snacks and crafts." }
    ]
  },
  {
    name: "Mexico",
    flag: "🇲🇽",
    lead: "Chichen_Itza",
    desc: "Mexico is a land of ancient cities, volcanic landscapes, colourful towns and living traditions.",
    unesco: [
      { n: "Chichen Itza", w: "Chichen_Itza", p: "Yucatán", y: "1988",
        b: "Chichen Itza rises from flat green land under a wide tropical sky.",
        u: "It was one of the most important cities of the Maya civilisation.",
        c: "During the equinox, sunlight creates the illusion of a serpent descending the pyramid." },
      { n: "Historic Centre of Mexico City", w: "Historic_center_of_Mexico_City", p: "Mexico City", y: "1987",
        b: "Mexico City’s historic centre mixes colonial churches, grand squares and Aztec ruins.",
        u: "The city was built on the site of Tenochtitlan, the Aztec capital.",
        c: "The Metropolitan Cathedral and Templo Mayor stand close together." },
      { n: "Teotihuacan", w: "Teotihuacan", p: "State of Mexico", y: "1987",
        b: "Teotihuacan is a vast ancient city of pyramids, avenues and platforms.",
        u: "It was one of the largest cities in the ancient Americas.",
        c: "Its name is often translated as “the place where the gods were created.”" },
      { n: "Historic Town of Guanajuato", w: "Guanajuato", p: "Guanajuato", y: "1988",
        b: "Guanajuato is a city of colourful houses, narrow streets and steep hills.",
        u: "The city grew rich from silver mining.",
        c: "Underground roads now carry traffic beneath the city." }
    ],
    famous: [
      { n: "Cancún Hotel Zone", w: "Cancún", p: "Quintana Roo",
        b: "Cancún’s Hotel Zone curves around turquoise water and white sand.",
        u: "It developed into one of Mexico’s most important tourist destinations.",
        c: "The area combines resort culture with access to ancient Maya heritage." },
      { n: "Tulum", w: "Tulum", p: "Quintana Roo",
        b: "Tulum’s Maya ruins stand on cliffs above the Caribbean Sea.",
        u: "Tulum was a major Maya port city.",
        c: "The Temple of the Wind God stands near the shore." },
      { n: "Palacio de Bellas Artes", w: "Palacio_de_Bellas_Artes", p: "Mexico City",
        b: "The Palace of Fine Arts has a colourful tiled dome and grand interior.",
        u: "It became Mexico’s most important cultural centre.",
        c: "Inside, murals by Diego Rivera explore history and national identity." },
      { n: "Xcaret Park", w: "Xcaret", p: "Riviera Maya, Quintana Roo",
        b: "Xcaret combines jungle, underground rivers, beaches and cultural performances.",
        u: "The park protects part of the Riviera Maya’s natural environment.",
        c: "Evening performances present Mexican music and traditions." }
    ]
  }
];

const tabs = document.getElementById("tabs");
const unescoGrid = document.getElementById("unescoGrid");
const famousGrid = document.getElementById("famousGrid");
const modal = document.getElementById("modal");
const lightbox = document.getElementById("lightbox");

const imageCache = {};
const galleryCache = {};
let current = 0;
let list = [];
let idx = 0;

async function getLead(w) {
  if (w in imageCache) return imageCache[w];
  try {
    const r = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(w));
    const d = await r.json();
    imageCache[w] = (d.originalimage && d.originalimage.source) || (d.thumbnail && d.thumbnail.source) || "";
  } catch (e) {
    imageCache[w] = "";
  }
  return imageCache[w];
}

async function getGallery(w) {
  if (w in galleryCache) return galleryCache[w];
  try {
    const r = await fetch("https://en.wikipedia.org/api/rest_v1/page/media-list/" + encodeURIComponent(w));
    const d = await r.json();
    const bad = /\.svg$|icon|logo|flag|map|symbol|commons-|wiki|question|edit-|ambox|padlock/i;
    const urls = [];
    (d.items || []).forEach(it => {
      if (it.type !== "image" || bad.test(it.title || "")) return;
      const s = it.srcset && it.srcset.length ? it.srcset[it.srcset.length - 1].src : "";
      if (!s) return;
      const full = s.startsWith("//") ? "https:" + s : s;
      if (!urls.includes(full)) urls.push(full);
    });
    galleryCache[w] = urls.slice(0, 12);
  } catch (e) {
    galleryCache[w] = [];
  }
  return galleryCache[w];
}

function makeCard(site, number, type) {
  const el = document.createElement("article");
  el.className = "card pop-in";
  el.innerHTML = `
    <img alt="${site.n}">
    <div class="card-shade"></div>
    <div class="rank">${number}</div>
    <div class="card-info">
      <h3>${site.n}</h3>
      <p>${site.p}${site.y ? " · UNESCO " + site.y : ""}</p>
      <div class="card-line"></div>
    </div>`;

  const img = el.querySelector("img");

  getLead(site.w).then(url => {
    if (!url) {
      img.remove();
      el.insertAdjacentHTML("afterbegin", `<div class="fallback">${site.n}</div>`);
      return;
    }
    img.onerror = () => {
      img.remove();
      el.insertAdjacentHTML("afterbegin", `<div class="fallback">${site.n}</div>`);
    };
    img.src = url;
  });

  el.onclick = () => openModal(type, number - 1);

  const fav = document.createElement("button");
  fav.className = "fav-btn";
  fav.textContent = isFavourite(site.n) ? "♥" : "♡";
  if (isFavourite(site.n)) fav.classList.add("active");

  fav.onclick = e => {
    e.stopPropagation();
    toggleFavourite(site.n, fav);
  };

  el.appendChild(fav);

  setTimeout(() => el.classList.add("show"), 80 * number);
  popObserver.observe(el);

  return el;
}

function showCountry(i) {
  current = i;
  const c = countries[i];

  document.querySelectorAll(".tab").forEach((t, n) => t.classList.toggle("active", n === i));

  document.getElementById("heroKicker").textContent = c.flag + "  Cinematic Heritage Journey";
  document.getElementById("heroTitle").textContent = c.name;
  document.getElementById("heroDesc").textContent = c.desc;
  document.getElementById("statUnesco").textContent = c.unesco.length;
  document.getElementById("statFamous").textContent = c.famous.length;
  document.getElementById("statStories").textContent = c.unesco.length + c.famous.length;

  const heroImg = document.getElementById("heroImg");
  heroImg.removeAttribute("src");

  getLead(c.lead).then(url => {
    if (url) heroImg.src = url;
  });

  unescoGrid.innerHTML = "";
  famousGrid.innerHTML = "";

  c.unesco.forEach((s, n) => unescoGrid.appendChild(makeCard(s, n + 1, "unesco")));
  c.famous.forEach((s, n) => famousGrid.appendChild(makeCard(s, n + 1, "famous")));

  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function openModal(type, n) {
  const c = countries[current];
  list = c.unesco.map(s => ({ s, type: "unesco" }))
    .concat(c.famous.map(s => ({ s, type: "famous" })));
  idx = (type === "unesco" ? 0 : c.unesco.length) + n;
  renderModal();
}

async function renderModal() {
  const item = list[idx];
  const s = item.s;

  document.getElementById("mTitle").textContent = s.n;
  document.getElementById("mPlace").textContent = countries[current].name + " · " + s.p;

  const pill = document.getElementById("mPill");
  pill.textContent = item.type === "unesco" ? "UNESCO World Heritage · " + s.y : "Famous Landmark";
  pill.className = "pill " + (item.type === "unesco" ? "gold" : "silver");

  document.getElementById("mStory").textContent =
    "This place is more than a destination. Its walls, landscapes and traditions preserve the memory of people who lived, believed, built and dreamed here.";

  document.getElementById("mBeauty").textContent = s.b;
  document.getElementById("mUnique").textContent = s.u;
  document.getElementById("mCulture").textContent = s.c;

  const img = document.getElementById("mImg");
  img.removeAttribute("src");

  getLead(s.w).then(url => {
    if (url) {
      img.src = url;
      img.style.display = "block";
    } else {
      img.style.display = "none";
    }
  });

  const gal = document.getElementById("gallery");
  const msg = document.getElementById("galMsg");
  gal.innerHTML = "";
  msg.textContent = "Loading photo journey...";
  modal.classList.remove("hidden");
  modal.scrollTop = 0;
  document.body.style.overflow = "hidden";

  const urls = await getGallery(s.w);
  if (list[idx].s !== s) return;

  msg.textContent = urls.length ? "" : "Gallery could not load. Check your internet connection and refresh the page.";

  urls.forEach(u => {
    const g = document.createElement("img");
    g.loading = "lazy";
    g.alt = s.n;
    g.onerror = () => g.remove();
    g.onclick = () => {
      document.getElementById("lbImg").src = u;
      lightbox.classList.remove("hidden");
    };
    g.src = u;
    gal.appendChild(g);
  });
}

function closeModal() {
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

document.getElementById("closeBtn").onclick = closeModal;
modal.onclick = e => { if (e.target === modal) closeModal(); };
lightbox.onclick = () => lightbox.classList.add("hidden");

document.getElementById("prevBtn").onclick = () => {
  idx = (idx - 1 + list.length) % list.length;
  renderModal();
};

document.getElementById("nextBtn").onclick = () => {
  idx = (idx + 1) % list.length;
  renderModal();
};

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if (!lightbox.classList.contains("hidden")) lightbox.classList.add("hidden");
    else closeModal();
  }
  if (modal.classList.contains("hidden")) return;
  if (e.key === "ArrowRight") document.getElementById("nextBtn").click();
  if (e.key === "ArrowLeft") document.getElementById("prevBtn").click();
});

countries.forEach((c, i) => {
  const b = document.createElement("button");
  b.className = "tab";
  b.textContent = c.flag + " " + c.name;
  b.onclick = () => showCountry(i);
  tabs.appendChild(b);
});

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

function searchSites() {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) return;

  let found = null;

  countries.forEach((country, ci) => {
    const all = [...country.unesco, ...country.famous];
    const match = all.find(s => s.n.toLowerCase().includes(q));
    if (match && !found) found = { country: ci, site: match };
  });

  if (found) {
    showCountry(found.country);
    setTimeout(() => {
      const cards = [...document.querySelectorAll(".card")];
      const target = cards.find(card =>
        card.querySelector("h3").textContent.toLowerCase().includes(q)
      );
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        target.style.boxShadow = "0 0 50px rgba(46,230,197,.65)";
        setTimeout(() => target.style.boxShadow = "", 2200);
      }
    }, 700);
  } else {
    alert("No heritage site found. Try Taj Mahal, Great Wall, Colosseum or Kyoto.");
  }
}

searchBtn.onclick = searchSites;
searchInput.addEventListener("keydown", e => {
  if (e.key === "Enter") searchSites();
});

let favourites = JSON.parse(localStorage.getItem("heritageFavourites") || "[]");

function saveFavourites() {
  localStorage.setItem("heritageFavourites", JSON.stringify(favourites));
}

function isFavourite(name) {
  return favourites.includes(name);
}

function toggleFavourite(name, btn) {
  if (isFavourite(name)) {
    favourites = favourites.filter(f => f !== name);
    btn.classList.remove("active");
    btn.textContent = "♡";
  } else {
    favourites.push(name);
    btn.classList.add("active");
    btn.textContent = "♥";
  }
  saveFavourites();
  renderFavourites();
}

function renderFavourites() {
  const section = document.getElementById("favouritesSection");
  const grid = document.getElementById("favouritesGrid");
  grid.innerHTML = "";

  if (!favourites.length) {
    section.classList.add("hidden");
    return;
  }

  section.classList.remove("hidden");

  countries.forEach(country => {
    const all = [...country.unesco, ...country.famous];

    all.forEach(site => {
      if (!favourites.includes(site.n)) return;

      const card = document.createElement("article");
      card.className = "card pop-in";
      card.innerHTML = `
        <img alt="${site.n}">
        <div class="card-shade"></div>
        <div class="card-info">
          <h3>${site.n}</h3>
          <p>${country.name} · ${site.p}</p>
          <div class="card-line"></div>
        </div>`;

      const img = card.querySelector("img");
      getLead(site.w).then(url => {
        if (url) img.src = url;
        else img.remove();
      });

      card.onclick = () => {
        const type = country.unesco.includes(site) ? "unesco" : "famous";
        const index = type === "unesco"
          ? country.unesco.indexOf(site)
          : country.famous.indexOf(site);

        showCountry(countries.indexOf(country));
        setTimeout(() => openModal(type, index), 500);
      };

      const fav = document.createElement("button");
      fav.className = "fav-btn active";
      fav.textContent = "♥";
      fav.onclick = e => {
        e.stopPropagation();
        toggleFavourite(site.n, fav);
      };

      card.appendChild(fav);
      grid.appendChild(card);

      setTimeout(() => card.classList.add("show"), 100);
    });
  });
}

const popElements = document.querySelectorAll(".pop-in, .pop-left, .pop-right");

const popObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: .15 });

popElements.forEach(el => popObserver.observe(el));

const complaintForm = document.getElementById("complaintForm");
const formMsg = document.getElementById("formMsg");

if (complaintForm) {
  complaintForm.addEventListener("submit", e => {
    e.preventDefault();

    const name = document.getElementById("cName").value.trim();
    const email = document.getElementById("cEmail").value.trim();
    const subject = document.getElementById("cSubject").value.trim();
    const message = document.getElementById("cMessage").value.trim();

    if (!name || !email || !subject || !message) {
      formMsg.textContent = "Please fill all fields.";
      formMsg.style.color = "#ff6b8a";
      return;
    }

    formMsg.textContent = "Thank you! Your complaint has been received.";
    formMsg.style.color = "var(--teal)";

    complaintForm.reset();
  });
}

const sparkleLayer = document.createElement("div");
sparkleLayer.style.position = "fixed";
sparkleLayer.style.inset = "0";
sparkleLayer.style.zIndex = "1";
sparkleLayer.style.pointerEvents = "none";
document.body.appendChild(sparkleLayer);

for (let i = 0; i < 28; i++) {
  const s = document.createElement("span");
  s.className = "sparkle";
  s.style.left = Math.random() * 100 + "vw";
  s.style.bottom = "-10px";

  const size = 2 + Math.random() * 4;
  s.style.width = size + "px";
  s.style.height = size + "px";

  s.style.animationDuration = 8 + Math.random() * 10 + "s";
  s.style.animationDelay = Math.random() * 12 + "s";

  sparkleLayer.appendChild(s);
}

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
  }, 1800);
});

renderFavourites();
showCountry(0);