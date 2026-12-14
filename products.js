// Shop settings and product list for minatocards.github.io.
//
// To mark an item sold:      set  status: "sold"
// To show a discount:        set  salePrice: 3999   (listPrice is then shown struck out)
// To remove a discount:      set  salePrice: null
// Prices are in rupees, whole numbers, no commas.

window.SHOP = {
  name: "Minato Cards",
  tagline: "Sealed Match Attax 2026/27 · UPI payment · Speed Post across India",
  whatsapp: "919625004604", // country code + number, no + or spaces
  upiQr: "",                // e.g. "images/upi-qr.png" once the QR is ready; empty hides the QR
  upiId: "",                // optional, e.g. "minatocards@ybl"
  // Razorpay Buy Now buttons. Razorpay allows 5 items per button, so items are split
  // across two. Each product's "pay" field says which button sells it.
  razorpay: {
    A: { id: "pl_UBwPL5nRoDeG8W", title: "Calendar, Full Box, Starter Pack, Mega Tins 1 and 2" },
    B: { id: "pl_UBwSYBK8K0s3M2", title: "Mega Tin 3 and Booster Tins 1 to 3" }
  },
  shippingNote: "Shipping charge is confirmed on WhatsApp before you pay.",
  instagram: ""             // optional, e.g. "https://instagram.com/minatocards"
};

window.PRODUCTS = [
  {
    id: "CAL",
    pay: "A",
    name: "Festive Countdown Calendar",
    image: "images/countdown-calendar.jpg",
    details: "24 packs of 4 cards, 10 Snow Globe Festive cards, 1 Infinity card, 1 rare base card",
    listPrice: 8499,
    salePrice: 6999,
    status: "available"
  },
  {
    id: "BOX",
    pay: "A",
    name: "Full Box",
    image: "images/full-box.jpg",
    details: "Full display box, includes 1 Hero Pack",
    listPrice: 19999,
    salePrice: 17499,
    status: "available"
  },
  {
    id: "SP",
    pay: "A",
    name: "Starter Pack",
    image: "images/starter-pack.jpg",
    details: "Binder, play pitch, 3 packs, 20th Anniversary LE, Infinity card, Tactic Combo card",
    listPrice: 4999,
    salePrice: 3999,
    status: "available"
  },
  {
    id: "MT1",
    pay: "A",
    name: "Mega Tin 1: Chart Toppers",
    image: "images/mega-tin-1-chart-toppers.jpg",
    details: "6 packs of 8 cards (48 cards), 4 Greatest Hits LE cards",
    listPrice: 4999,
    salePrice: 3999,
    status: "available"
  },
  {
    id: "MT2",
    pay: "A",
    name: "Mega Tin 2: New Entries",
    image: "images/mega-tin-2-new-entries.jpg",
    details: "6 packs of 8 cards (48 cards), 4 Greatest Hits LE cards",
    listPrice: 4999,
    salePrice: 3999,
    status: "available"
  },
  {
    id: "MT3",
    pay: "B",
    name: "Mega Tin 3: Record Breakers",
    image: "images/mega-tin-3-record-breakers.jpg",
    details: "6 packs of 8 cards (48 cards), 4 Greatest Hits LE cards",
    listPrice: 4999,
    salePrice: 3999,
    status: "available"
  },
  {
    id: "BT1",
    pay: "B",
    name: "Booster Tin 1: Strike Team",
    image: "images/booster-tin-1-strike-team.jpg",
    details: "32 cards, 4 Age of Heroes LE cards",
    listPrice: 3199,
    salePrice: 2599,
    status: "available"
  },
  {
    id: "BT2",
    pay: "B",
    name: "Booster Tin 2: Anime Athletes",
    image: "images/booster-tin-2-anime-athletes.jpg",
    details: "32 cards, 4 Age of Heroes LE cards",
    listPrice: 3199,
    salePrice: 2599,
    status: "available"
  },
  {
    id: "BT3",
    pay: "B",
    name: "Booster Tin 3: Pixel Power",
    image: "images/booster-tin-3-pixel-power.jpg",
    details: "32 cards, 4 Age of Heroes LE cards",
    listPrice: 3199,
    salePrice: 2599,
    status: "available"
  }
];
