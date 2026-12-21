// Shop settings and product list for minatocards.github.io.
//
// Each product has game (e.g. "Football", "Pokémon", "One Piece"), series (e.g.
// "Match Attax 2026/27") and type ("Tin", "Box", "Pack", "Calendar", "Single" ...).
// The filters on the page are built from these, so new series need no page changes.
//
// To mark an item sold:      set  status: "sold"
// To show a discount:        set  salePrice: 3999   (listPrice is then shown struck out)
// To remove a discount:      set  salePrice: null
// Buying is by WhatsApp only (Razorpay buttons removed 2026-12-20).
// listPrice: null shows "Ask for price" (used for singles until prices are set).
// Prices are in rupees, whole numbers, no commas.
// After editing this file, bump the ?v= number on products.js in index.html so browsers reload it.

window.SHOP = {
  showPrices: false, // Aseem asked 2026-12-21 to hide prices on the page; set true to show them again
  name: "Minato Cards",
  tagline: "Genuine factory-sealed packs, tins and boxes, plus single cards. Free shipping with tracking.",
  featured: ["MT1", "CAL", "BT2"], // product ids shown in the hero; first available ones are used if these sell
  whatsapp: "919625004604", // country code + number, no + or spaces
  upiQr: "",                // e.g. "images/upi-qr.png" once the QR is ready; empty hides the QR
  upiId: "",                // optional, e.g. "minatocards@ybl"
  shippingNote: "Speed Post with tracking, all India",
  instagram: "" // Instagram links hidden at Aseem's request 2026-12-18; was https://www.instagram.com/landedcards/
};

window.PRODUCTS = [
  {
    id: "CAL",
    game: "Football",
    series: "Match Attax 2026/27",
    type: "Calendar",
    name: "Festive Countdown Calendar",
    image: "images/countdown-calendar.jpg",
    details: "24 packs of 4 cards, 10 Snow Globe Festive cards, 1 Infinity card, 1 rare base card",
    listPrice: 8499,
    salePrice: 6999,
    status: "available"
  },
  {
    id: "BOX",
    game: "Football",
    series: "Match Attax 2026/27",
    type: "Box",
    name: "Full Box",
    image: "images/full-box.jpg",
    details: "Full display box, includes 1 Hero Pack",
    listPrice: 19999,
    salePrice: 17499,
    status: "available"
  },
  {
    id: "SP",
    game: "Football",
    series: "Match Attax 2026/27",
    type: "Pack",
    name: "Starter Pack",
    image: "images/starter-pack.jpg",
    details: "Binder, play pitch, 3 packs, 20th Anniversary LE, Infinity card, Tactic Combo card",
    listPrice: 4999,
    salePrice: 3999,
    status: "removed" // opened by Aseem 2026-12-18, no longer for sale
  },
  {
    id: "MT1",
    game: "Football",
    series: "Match Attax 2026/27",
    type: "Tin",
    name: "Mega Tin 1: Chart Toppers",
    image: "images/mega-tin-1-chart-toppers.jpg",
    details: "6 packs of 8 cards (48 cards), 4 Greatest Hits LE cards",
    listPrice: 4999,
    salePrice: 3999,
    status: "available"
  },
  {
    id: "MT2",
    game: "Football",
    series: "Match Attax 2026/27",
    type: "Tin",
    name: "Mega Tin 2: New Entries",
    image: "images/mega-tin-2-new-entries.jpg",
    details: "6 packs of 8 cards (48 cards), 4 Greatest Hits LE cards",
    listPrice: 4999,
    salePrice: 3999,
    status: "available"
  },
  {
    id: "MT3",
    game: "Football",
    series: "Match Attax 2026/27",
    type: "Tin",
    name: "Mega Tin 3: Record Breakers",
    image: "images/mega-tin-3-record-breakers.jpg",
    details: "6 packs of 8 cards (48 cards), 4 Greatest Hits LE cards",
    listPrice: 4999,
    salePrice: 3999,
    status: "available"
  },
  {
    id: "BT1",
    game: "Football",
    series: "Match Attax 2026/27",
    type: "Tin",
    name: "Booster Tin 1: Strike Team",
    image: "images/booster-tin-1-strike-team.jpg",
    details: "32 cards, 4 Age of Heroes LE cards",
    listPrice: 3199,
    salePrice: 2599,
    status: "available"
  },
  {
    id: "BT2",
    game: "Football",
    series: "Match Attax 2026/27",
    type: "Tin",
    name: "Booster Tin 2: Anime Athletes",
    image: "images/booster-tin-2-anime-athletes.jpg",
    details: "32 cards, 4 Age of Heroes LE cards",
    listPrice: 3199,
    salePrice: 2599,
    status: "available"
  },
  {
    id: "BT3",
    game: "Football",
    series: "Match Attax 2026/27",
    type: "Tin",
    name: "Booster Tin 3: Pixel Power",
    image: "images/booster-tin-3-pixel-power.jpg",
    details: "32 cards, 4 Age of Heroes LE cards",
    listPrice: 3199,
    salePrice: 2599,
    status: "available"
  }
];

// Single cards (scanned 2026-12-20). card() fills in the shared fields.
// Last number is the price in rupees (set 2026-12-20 by rarity and player). Minimum ₹250 per single (Aseem, 2026-12-21). Leave it off to show "Ask for price". Mark sold the same way as above (status).
function card(id, no, player, team, style, rarity, file, price) {
  return { id: id, game: "Football", series: "Match Attax 2026/27", type: "Single", single: true,
    name: player + " " + style, image: "images/singles/" + file + ".jpg",
    rarity: rarity, details: "#" + no + " · " + team,
    listPrice: price || null, salePrice: null, status: "available" };
}
window.PRODUCTS = window.PRODUCTS.concat([
  card("S01", "457", "Loïs Openda", "Juventus", "Goaliaths", "Rare", "457-openda", 250),
  card("S02", "185", "Nahuel Molina", "Atlético de Madrid", "Man of the Match Wildcard", "Rare", "185-molina", 250),
  card("S03", "487", "Gabriel Magalhães", "Arsenal", "Supreme Master", "Rare", "487-gabriel", 250),
  card("S04", "9", "Bruno Fernandes", "Manchester United", "Infinity", "Super-Rare", "9-bruno-fernandes", 499),
  card("S05", "167", "Nicolas Pépé", "Villarreal", "Man of the Match Wildcard", "Rare", "167-pepe", 250),
  card("S06", "33", "Rodri", "Manchester City", "Master", "Rare", "33-rodri", 250),
  card("S07", "150", "Rodrygo", "Real Madrid", "Power Play Signature Style", "Rare", "150-rodrygo", 250),
  card("S08", "318", "Tomás Araújo", "Benfica", "Teal foil", "Rare", "318-tomas-araujo", 250),
  card("S09", "462", "Morgan Rogers", "Aston Villa", "Slick", "Rare", "462-morgan-rogers", 250),
  card("S10", "309", "Pepê", "FC Porto", "Teal foil", "Rare", "309-pepe", 250),
  card("S11", "224", "Minjae Kim", "FC Bayern München", "Fortress", "Rare", "224-minjae-kim", 250),
  card("S12", "347", "Ibrahim Mbaye", "Paris Saint-Germain", "Man of the Match Wildcard", "Rare", "347-ibrahim-mbaye", 250),
  card("S13", "468", "Kenan Yildiz", "Juventus", "Slick", "Rare", "468-yildiz", 250),
  card("S14", "420", "Odilon Kossounou", "Atalanta", "Power Play Signature Style", "Rare", "420-kossounou", 250),
  card("S15", "113", "Rayan", "AFC Bournemouth", "Man of the Match Wildcard", "Rare", "113-rayan", 250),
  card("S16", "241", "Maximilian Beier", "Borussia Dortmund", "Goaliaths", "Rare", "241-beier", 250),
  card("S17", "365", "Frans Krätzig", "FC Salzburg", "Man of the Match Wildcard", "Rare", "365-kratzig", 250),
  card("S18", "96", "Alexander Isak", "Liverpool", "Power Play Signature Style", "Rare", "96-isak", 250),
  card("S19", "460", "Viktor Gyökeres", "Arsenal", "Slick", "Rare", "460-gyokeres", 250),
  card("S20", "472", "Florian Wirtz", "Liverpool", "Genuine Genius", "Rare", "472-wirtz", 250),
  card("S21", "61", "Benjamin Šeško", "Manchester United", "Goaliaths", "Rare", "61-sesko", 250),
  card("S22", "225", "Manuel Neuer", "FC Bayern München", "20th Anniversary", "Limited Edition", "225-neuer", 299),
  card("S23", "BN 1", "Eberechi Eze", "Arsenal", "Black Nitro", "Limited Edition", "bn1-eze", 349)
]);
