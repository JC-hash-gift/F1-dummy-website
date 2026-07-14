// ─────────────────────────────────────────────────────────────────
//  F1 DYNAMIC FEATURES
//  1. Auto Next Race Banner (IST-aware)
//  2. Auto-sorted Driver & Team Standings
// ─────────────────────────────────────────────────────────────────

// ── 1. 2025 F1 RACE CALENDAR (all dates/times in IST) ──────────────
// Each entry: { name, circuit, country, flagEmoji, startIST: "YYYY-MM-DDTHH:MM" }
// Race start = Sunday lights-out time in IST
const RACE_CALENDAR_2025 = [
  { name: "Australian Grand Prix",     circuit: "Albert Park",             country: "Australia",    startIST: "2026-03-08T05:30" }, // Race on Sunday, March 8 [citation:1][citation:5]
{ name: "Chinese Grand Prix",        circuit: "Shanghai",                country: "China",         startIST: "2026-03-15T07:00" }, // Sprint weekend [citation:1][citation:5]
{ name: "Japanese Grand Prix",       circuit: "Suzuka",                  country: "Japan",         startIST: "2026-03-29T12:00" }, // Race on Sunday, March 29 [citation:1][citation:5]
{ name: "Miami Grand Prix",          circuit: "Miami International",     country: "USA",           startIST: "2026-05-03T23:30" }, // Sprint weekend [citation:1][citation:5]
{ name: "Canadian Grand Prix",       circuit: "Circuit Gilles Villeneuve", country: "Canada",      startIST: "2026-05-24T23:30" }, // Sprint weekend [citation:1][citation:5]
{ name: "Monaco Grand Prix",         circuit: "Circuit de Monaco",       country: "Monaco",        startIST: "2026-06-07T18:30" }, // Race on Sunday, June 7 [citation:5][citation:8]
{ name: "Barcelona-Catalunya Grand Prix", circuit: "Circuit de Barcelona-Catalunya", country: "Spain", startIST: "2026-06-14T17:30" }, // Race on Sunday, June 14 [citation:5][citation:8]
{ name: "Austrian Grand Prix",       circuit: "Red Bull Ring",           country: "Austria",       startIST: "2026-06-28T16:30" }, // Race on Sunday, June 28 [citation:5][citation:8]
{ name: "British Grand Prix",        circuit: "Silverstone",             country: "UK",            startIST: "2026-07-05T18:30" }, // Sprint weekend [citation:1][citation:5]
{ name: "Belgian Grand Prix",        circuit: "Spa-Francorchamps",       country: "Belgium",       startIST: "2026-07-19T17:30" }, // Race on Sunday, July 19 [citation:5][citation:8]
{ name: "Hungarian Grand Prix",      circuit: "Hungaroring",             country: "Hungary",       startIST: "2026-07-26T17:30" }, // Race on Sunday, July 26 [citation:5][citation:8]
{ name: "Dutch Grand Prix",          circuit: "Zandvoort",               country: "Netherlands",   startIST: "2026-08-23T17:30" }, // Sprint weekend [citation:1][citation:5]
{ name: "Italian Grand Prix",        circuit: "Monza",                   country: "Italy",         startIST: "2026-09-06T17:30" }, // Race on Sunday, September 6 [citation:5][citation:8]
{ name: "Spanish Grand Prix",        circuit: "Madrid",                  country: "Spain",         startIST: "2026-09-13T17:30" }, // New race on Sunday, September 13 [citation:1][citation:5]
{ name: "Azerbaijan Grand Prix",     circuit: "Baku City Circuit",       country: "Azerbaijan",    startIST: "2026-09-26T17:30" }, // Race on Saturday, September 26 [citation:3][citation:5]
{ name: "Singapore Grand Prix",      circuit: "Marina Bay",              country: "Singapore",     startIST: "2026-10-11T19:30" }, // Sprint weekend [citation:1][citation:5]
{ name: "United States Grand Prix",  circuit: "Circuit of the Americas", country: "USA",           startIST: "2026-10-25T23:30" }, // Race on Sunday, October 25 [citation:5][citation:8]
{ name: "Mexico City Grand Prix",    circuit: "Autodromo Hermanos Rodriguez", country: "Mexico",   startIST: "2026-11-01T23:30" }, // Race on Sunday, November 1 [citation:5][citation:8]
{ name: "São Paulo Grand Prix",      circuit: "Interlagos",              country: "Brazil",        startIST: "2026-11-08T21:30" }, // Race on Sunday, November 8 [citation:5][citation:8]
{ name: "Las Vegas Grand Prix",      circuit: "Las Vegas Strip",         country: "USA",           startIST: "2026-11-21T11:30" }, // Race on Saturday, November 21 [citation:5][citation:7]
{ name: "Qatar Grand Prix",          circuit: "Lusail",                  country: "Qatar",         startIST: "2026-11-29T22:00" }, // Race on Sunday, November 29 [citation:5][citation:7]
{ name: "Abu Dhabi Grand Prix",      circuit: "Yas Marina",              country: "UAE",           startIST: "2026-12-06T17:30" }, // Race on Sunday, December 6 [citation:1][citation:5]
];

// ── 2. DRIVER DATA (update points here — sorting is automatic) ────────
// Just edit the `points` field. Order here doesn't matter.
const DRIVER_DATA = [
  {
    name: "Kimi Antonelli",    team: "Mercedes",         points: 156,
    flagSrc: "https://cdn-icons-png.flaticon.com/512/197/197626.png",
    flagAlt: "Italy Flag",
    photoSrc: "https://media.formula1.com/image/upload/c_fill,w_720/q_auto/v1740000001/common/f1/2026/mercedes/andant01/2026mercedesandant01right.webp",
    cardClass: "first",        // "first" = orange, "second" = blue, "third" = orange
  },
  {
    name: "Lewis Hamilton",  team: "Ferrari", points: 115,
    flagSrc: "https://cdn-icons-png.flaticon.com/512/197/197374.png",
    flagAlt: "UK Flag",
    photoSrc: "https://media.formula1.com/image/upload/c_fill,w_720/q_auto/v1740000001/common/f1/2026/ferrari/lewham01/2026ferrarilewham01right.webp",
    cardClass: "second",
  },
  {
    name: "George Russell",   team: "Mercedes",         points: 106,
    flagSrc: "https://cdn-icons-png.flaticon.com/512/197/197374.png",
    flagAlt: "UK Flag",
    photoSrc: "https://media.formula1.com/image/upload/c_fill,w_720/q_auto/v1740000001/common/f1/2026/mercedes/georus01/2026mercedesgeorus01right.webp",
    cardClass: "third",
  },
];

// ── 3. TEAM DATA (update points here — sorting is automatic) ─────────
const TEAM_DATA = [
  {
    name: "Mercedes",       drivers: ["George Russell", "Kimi Antonelli"], points: 262,
    logoSrc: "https://media.formula1.com/image/upload/c_fit,h_64/q_auto/v1740000000/common/f1/2025/mercedes/2025mercedeslogowhite.webp",
    logoAlt: "Mercedes Logo",
    carSrc:  "https://media.formula1.com/image/upload/c_lfill,w_3392/q_auto/v1740000001/common/f1/2026/mercedes/2026mercedescarright.webp",
    carAlt:  "Mercedes Car",
    cardClass: "mercedes",
  },
  {
    name: "Ferrari",      drivers: ["Charles Leclerc", "Lewis Hamilton"], points: 190,
    logoSrc: "https://media.formula1.com/image/upload/c_fit,h_64/q_auto/v1740000001/common/f1/2025/ferrari/2025ferrarilogolight.webp",
    logoAlt: "Ferrari Logo",
    carSrc:  "https://media.formula1.com/image/upload/c_lfill,w_3392/q_auto/v1740000001/common/f1/2026/ferrari/2026ferraricarright.webp",
    carAlt:  "Ferrari Car",
    cardClass: "ferrari",
  },
  {
    name: "McLaren", drivers: ["Lando Norris", "Oscar Piastri"], points: 141,
    logoSrc: "https://media.formula1.com/image/upload/c_fit,h_64/q_auto/v1740000000/common/f1/2025/mclaren/2025mclarenlogowhite.webp",
    logoAlt: "McLaren Logo",
    carSrc:  "https://media.formula1.com/image/upload/c_lfill,w_3392/q_auto/v1740000001/common/f1/2026/mclaren/2026mclarencarright.webp",
    carAlt:  "McLaren Car",
    cardClass: "mclaren",
  },
];

// ── POSITION STYLE MAPPING ────────────────────────────────────────────
const POSITION_CARD_CLASSES = ["first", "second", "third"];

// ─────────────────────────────────────────────────────────────────────
//  NEXT RACE BANNER
// ─────────────────────────────────────────────────────────────────────
function updateNextRaceBanner() {
  const banner = document.querySelector(".next-race");
  if (!banner) return;

  // Current time in IST (UTC+5:30)
  const nowUTC = Date.now();
  const IST_OFFSET_MS = (5 * 60 + 30) * 60 * 1000;
  const nowIST = new Date(nowUTC + IST_OFFSET_MS);

  // Find the next race that hasn't started yet
  let nextRace = null;
  for (const race of RACE_CALENDAR_2025) {
    const raceDate = new Date(race.startIST + ":00+05:30");
    if (raceDate > new Date()) {
      nextRace = { ...race, dateObj: raceDate };
      break;
    }
  }

  if (!nextRace) {
    // Season over
    banner.innerHTML = `<span>🏁 Season Complete</span><span style="font-weight:bold;margin-left:5px;">See you in 2026!</span>`;
    return;
  }

  // Format date range for race weekend (Fri–Sun)
  const raceDay = nextRace.dateObj;
  const fri = new Date(raceDay); fri.setDate(raceDay.getDate() - 2);
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const dateLabel = `${fri.getDate()}–${raceDay.getDate()} ${months[raceDay.getMonth()]}`;

  // Countdown
  function getCountdown() {
    const diff = nextRace.dateObj - new Date();
    if (diff <= 0) return "LIVE NOW 🔴";
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    if (d > 0) return `in ${d}d ${h}h`;
    if (h > 0) return `in ${h}h ${m}m`;
    return `in ${m}m`;
  }

  function render() {
    banner.innerHTML = `
      <span>🏁 Next Race</span>
      <span style="font-weight:bold;margin-left:5px;">${nextRace.country}</span>
      <span class="next-race-date">${dateLabel}</span>
      <span class="next-race-countdown">${getCountdown()}</span>
    `;
  }

  render();
  setInterval(render, 60000); // refresh every minute
}

// ─────────────────────────────────────────────────────────────────────
//  AUTO-SORTED DRIVER CARDS
// ─────────────────────────────────────────────────────────────────────
function renderDriverCards() {
  const container = document.querySelector(".driver-cards");
  if (!container) return;

  // Sort descending by points
  const sorted = [...DRIVER_DATA].sort((a, b) => b.points - a.points);

  container.innerHTML = sorted.map((d, i) => {
    const pos = i + 1;
    const suffix = pos === 1 ? "st" : pos === 2 ? "nd" : "rd";
    // Remap card class by rank
    const rankClass = POSITION_CARD_CLASSES[i] || "";
    return `
      <div class="driver-card ${rankClass}">
        <div class="driver-info">
          <span class="position">${pos}<sup>${suffix}</sup></span>
          <h2 class="name">${d.name}</h2>
          <p class="team">${d.team}</p>
          <img class="flag" src="${d.flagSrc}" alt="${d.flagAlt}">
          <p class="points">${d.points}<span>PTS</span></p>
        </div>
        <img class="driver-photo" src="${d.photoSrc}" alt="${d.name}">
      </div>
    `;
  }).join("");
}

// ─────────────────────────────────────────────────────────────────────
//  AUTO-SORTED TEAM CARDS
// ─────────────────────────────────────────────────────────────────────
function renderTeamCards() {
  // The team cards sit inside .team-cards > .driver-cards
  const containers = document.querySelectorAll(".team-cards .driver-cards");
  if (!containers.length) return;
  const container = containers[0];

  const sorted = [...TEAM_DATA].sort((a, b) => b.points - a.points);

  container.innerHTML = sorted.map((t, i) => {
    const pos = i + 1;
    const suffix = pos === 1 ? "st" : pos === 2 ? "nd" : "rd";
    return `
      <div class="driver-card team-card ${t.cardClass}">
        <div class="driver-info">
          <span class="position">${pos}<sup>${suffix}</sup></span>
          <h2 class="name">${t.name}</h2>
          <p class="team">${t.drivers.join("<br>")}</p>
          <img class="logo" src="${t.logoSrc}" alt="${t.logoAlt}">
          <p class="points">${t.points}<span>PTS</span></p>
        </div>
        <img class="driver-car" src="${t.carSrc}" alt="${t.carAlt}">
      </div>
    `;
  }).join("");
}

// ─────────────────────────────────────────────────────────────────────
//  BOOT
// ─────────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  updateNextRaceBanner();
  renderDriverCards();
  renderTeamCards();
});