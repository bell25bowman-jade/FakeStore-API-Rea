function makePlaceholder(label, background, foreground) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="${background}" />
      <text
        x="200"
        y="200"
        text-anchor="middle"
        dominant-baseline="middle"
        font-family="Arial, sans-serif"
        font-size="30"
        fill="${foreground}"
      >${label}</text>
    </svg>
  `;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const fallbackProducts = [
  {
    id: 101,
    title: "Canvas Weekender Tote",
    price: 34.99,
    description:
      "A roomy everyday tote with reinforced straps and a structured base for work, travel, or errands.",
    category: "bags",
    image: makePlaceholder("Weekender Tote", "#f4efe6", "#3a2f24"),
  },
  {
    id: 102,
    title: "Minimal Desk Lamp",
    price: 48.5,
    description:
      "An adjustable matte-finish desk lamp with warm LED light and a compact footprint.",
    category: "home",
    image: makePlaceholder("Desk Lamp", "#e8ecef", "#23313f"),
  },
  {
    id: 103,
    title: "Trail Running Shoes",
    price: 79.0,
    description:
      "Lightweight trail shoes with grippy outsoles and breathable mesh for long weekend runs.",
    category: "shoes",
    image: makePlaceholder("Trail Shoes", "#e9f0e1", "#29402a"),
  },
  {
    id: 104,
    title: "Oversized Knit Sweater",
    price: 55.25,
    description:
      "A soft, relaxed sweater designed for layering in cooler weather without feeling bulky.",
    category: "clothing",
    image: makePlaceholder("Knit Sweater", "#f2e7ef", "#4c3046"),
  },
  {
    id: 105,
    title: "Stoneware Mug Set",
    price: 24.0,
    description:
      "Set of two glazed stoneware mugs with a tapered shape that feels balanced in hand.",
    category: "kitchen",
    image: makePlaceholder("Mug Set", "#f1eee8", "#5a4635"),
  },
  {
    id: 106,
    title: "Wireless Earbuds",
    price: 64.95,
    description:
      "Pocket-sized earbuds with touch controls, USB-C charging, and clear voice pickup.",
    category: "electronics",
    image: makePlaceholder("Earbuds", "#e6eef9", "#203554"),
  },
];

export default fallbackProducts;
