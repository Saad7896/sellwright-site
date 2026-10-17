// All editable site content lives here. Update numbers, services or FAQ
// without touching the components.

export const site = {
  name: "Sellwright",
  tagline: "eBay account management",
  owner: "Saad",
  email: "saadashraf2454@gmail.com",
  description:
    "End-to-end eBay account management for sellers in the UK, Australia and the US: product hunting, listings, orders, customer service and account health.",
};

export const markets = [
  {
    code: "UK",
    site: "ebay.co.uk",
    currency: "GBP £",
    note: "My main market, with experience running a UK Ltd company's account.",
    status: "Core market",
  },
  {
    code: "AU",
    site: "ebay.com.au",
    currency: "AUD A$",
    note: "Product research, store setup and daily operations for Australian buyers.",
    status: "Core market",
  },
  {
    code: "US",
    site: "ebay.com",
    currency: "USD $",
    note: "Available for clients with a US seller account.",
    status: "On request",
  },
];

export const services = [
  {
    code: "HUNT",
    title: "Product hunting",
    body: "Researching what sells in your marketplace, checking demand, margin and competition before anything is listed.",
  },
  {
    code: "LIST",
    title: "Listing creation",
    body: "Titles, item specifics, photos and pricing written to rank in eBay search and convert.",
  },
  {
    code: "SELL",
    title: "Orders & fulfilment",
    body: "Placing supplier orders, uploading tracking and keeping dispatch inside your handling time.",
  },
  {
    code: "CARE",
    title: "Customer service",
    body: "Buyer messages, returns and cancellations answered quickly and politely, in the buyer's time zone.",
  },
  {
    code: "SHIELD",
    title: "Account health",
    body: "Watching defect rate, late shipments and cases, and handling Item Not Received and return disputes.",
  },
  {
    code: "REPORT",
    title: "Monthly reporting",
    body: "A clear monthly statement of sales, costs, fees and profit, so the split is easy to check.",
  },
];

export const splits = [
  {
    title: "You invest in the business",
    client: 50,
    agency: 50,
    note: "You fund the working capital. Profit is split equally.",
  },
  {
    title: "No investment from you",
    client: 40,
    agency: 60,
    note: "You provide the eBay account. I fund and run the operation.",
  },
];

export const steps = [
  { title: "Discovery call", body: "We talk about your account, your market and whether you want to invest." },
  { title: "Account review", body: "I check account health, limits and settings, and fix what's needed before listing." },
  { title: "Product hunting", body: "I build a shortlist of products for your marketplace with margins worked out." },
  { title: "Listing & launch", body: "Listings go live in batches so we can see what sells and scale it." },
  { title: "Daily operations", body: "Orders, tracking, messages and returns are handled every day." },
  { title: "Monthly statement", body: "You get a monthly report and the profit is split as agreed." },
];

// Source: eBay Seller Hub "Listings sales report" CSV exports.
// "net" = total sales minus eBay selling costs; before product/supplier costs.
export const results = [
  {
    market: "eBay UK",
    period: "1–31 August 2026",
    currency: "GBP",
    symbol: "£",
    totalSales: 2739.87,
    units: 486,
    unitsNote: "Across 15 listings",
    avgPrice: 5.64,
    avgNote: "Low-ticket, high-volume range",
    net: 2187.25,
    feePct: 20,
    taxNote: "Including VAT",
    top: [
      { name: "Visual kids' timer", sold: 93, sales: 569.26 },
      { name: "LED mirror alarm clock", sold: 102, sales: 532.38 },
      { name: "Memory foam travel pillow", sold: 54, sales: 309.35 },
      { name: "Wireless earbuds", sold: 45, sales: 288.6 },
      { name: "Dishwasher cutlery basket", sold: 51, sales: 242.5 },
      { name: "Water butt connector kit", sold: 35, sales: 198.26 },
    ],
  },
  {
    market: "eBay Australia",
    period: "1–31 July 2026",
    currency: "AUD",
    symbol: "A$",
    totalSales: 1372.86,
    units: 127,
    unitsNote: "Across 15 products",
    avgPrice: 10.81,
    avgNote: "Home, kitchen and comfort items",
    net: 1093.47,
    feePct: 20,
    taxNote: "Including GST",
    top: [
      { name: "Dishwasher cutlery basket", sold: 34, sales: 362.8 },
      { name: "Gel seat cushion", sold: 34, sales: 347.3 },
      { name: "Night mouthguard set", sold: 17, sales: 174.03 },
      { name: "Pull-up resistance bands", sold: 8, sales: 171.92 },
    ],
  },
];

export const facts = [
  { label: "Experience", value: "~1.5 years on eBay dropshipping" },
  { label: "Client results", value: "A UK Ltd client account ranked in the top 1–4% of sellers in most of its categories" },
  { label: "Research", value: "Structured product research scoring demand, margin and competition" },
  { label: "Account care", value: "Experience resolving fraudulent Item Not Received claims" },
  { label: "Markets", value: "eBay UK and Australia, US on request" },
];

export const faqs = [
  {
    q: "Do I keep ownership of my eBay account?",
    a: "Yes. The account stays in your name. I work on it as your manager.",
  },
  {
    q: "What do I need to get started?",
    a: "An eBay seller account in the UK, Australia or US, ideally a business account. If you don't have one yet, we can talk through setting it up.",
  },
  {
    q: "How is the profit split decided?",
    a: "If you invest in the business, profit is split 50/50. If you don't invest, the split is 60/40, with 60% to Sellwright for funding and running the operation.",
  },
  {
    q: "Dropship or stock: which should I choose?",
    a: "Dropship is the usual starting point because it needs no stock. Once products prove themselves, the stock model can improve delivery times and margins.",
  },
  {
    q: "How do I see what's happening on my account?",
    a: "You can log in to your account at any time, and you get a monthly statement of sales, costs and profit.",
  },
];
