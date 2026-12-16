// Shop settings and product list for minatocards.github.io.
//
// To mark an item sold:      set  status: "sold"
// To show a discount:        set  salePrice: 3999   (listPrice is then shown struck out)
// To remove a discount:      set  salePrice: null
// razorpay: the item's own Razorpay Buy Now button ID (change its price in Razorpay too)
// Prices are in rupees, whole numbers, no commas.
// After editing this file, bump the ?v= number on products.js in index.html so browsers reload it.

window.SHOP = {
  name: "Landed",
  tagline: "Real cards. Real receipts. Already in India. Brand new, factory sealed Match Attax 2026/27, one of each, shipped free.",
  whatsapp: "919625004604", // country code + number, no + or spaces
  upiQr: "",                // e.g. "images/upi-qr.png" once the QR is ready; empty hides the QR
  upiId: "",                // optional, e.g. "minatocards@ybl"
  shippingNote: "Speed Post with tracking, all India",
  instagram: "https://www.instagram.com/landedcards/"
};

window.PRODUCTS = [
  {
    id: "CAL",
    razorpay: "pl_UBwYznukcjZcM7", // Razorpay Buy Now button for this item
    name: "Festive Countdown Calendar",
    image: "images/countdown-calendar.jpg",
    details: "24 packs of 4 cards, 10 Snow Globe Festive cards, 1 Infinity card, 1 rare base card",
    listPrice: 8499,
    salePrice: 6999,
    status: "available"
  },
  {
    id: "BOX",
    razorpay: "pl_UBwZpzswUNLEoc", // Razorpay Buy Now button for this item
    name: "Full Box",
    image: "images/full-box.jpg",
    details: "Full display box, includes 1 Hero Pack",
    listPrice: 19999,
    salePrice: 17499,
    status: "available"
  },
  {
    id: "SP",
    razorpay: "pl_UBwajOEHLCH8jF", // Razorpay Buy Now button for this item
    name: "Starter Pack",
    image: "images/starter-pack.jpg",
    details: "Binder, play pitch, 3 packs, 20th Anniversary LE, Infinity card, Tactic Combo card",
    listPrice: 4999,
    salePrice: 3999,
    status: "available"
  },
  {
    id: "MT1",
    razorpay: "pl_UBwcJxJc9yjLqL", // Razorpay Buy Now button for this item
    name: "Mega Tin 1: Chart Toppers",
    image: "images/mega-tin-1-chart-toppers.jpg",
    details: "6 packs of 8 cards (48 cards), 4 Greatest Hits LE cards",
    listPrice: 4999,
    salePrice: 3999,
    status: "available"
  },
  {
    id: "MT2",
    razorpay: "pl_UBwd5322hDbI42", // Razorpay Buy Now button for this item
    name: "Mega Tin 2: New Entries",
    image: "images/mega-tin-2-new-entries.jpg",
    details: "6 packs of 8 cards (48 cards), 4 Greatest Hits LE cards",
    listPrice: 4999,
    salePrice: 3999,
    status: "available"
  },
  {
    id: "MT3",
    razorpay: "pl_UBwdnMR7c5KRGT", // Razorpay Buy Now button for this item
    name: "Mega Tin 3: Record Breakers",
    image: "images/mega-tin-3-record-breakers.jpg",
    details: "6 packs of 8 cards (48 cards), 4 Greatest Hits LE cards",
    listPrice: 4999,
    salePrice: 3999,
    status: "available"
  },
  {
    id: "BT1",
    razorpay: "pl_UBwePzFPmG2Kty", // Razorpay Buy Now button for this item
    name: "Booster Tin 1: Strike Team",
    image: "images/booster-tin-1-strike-team.jpg",
    details: "32 cards, 4 Age of Heroes LE cards",
    listPrice: 3199,
    salePrice: 2599,
    status: "available"
  },
  {
    id: "BT2",
    razorpay: "pl_UBwf2Sjzpu4uiO", // Razorpay Buy Now button for this item
    name: "Booster Tin 2: Anime Athletes",
    image: "images/booster-tin-2-anime-athletes.jpg",
    details: "32 cards, 4 Age of Heroes LE cards",
    listPrice: 3199,
    salePrice: 2599,
    status: "available"
  },
  {
    id: "BT3",
    razorpay: "pl_UBwfhFKRHhMs1r", // Razorpay Buy Now button for this item
    name: "Booster Tin 3: Pixel Power",
    image: "images/booster-tin-3-pixel-power.jpg",
    details: "32 cards, 4 Age of Heroes LE cards",
    listPrice: 3199,
    salePrice: 2599,
    status: "available"
  }
];
