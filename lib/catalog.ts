export type Watch = {
  id: string;
  ref: string;
  name: string;
  category: "Diver" | "Chronograph" | "Dress" | "GMT";
  price: number;
  desc: string;
  detailRef: string;
  detailDesc: string;
  img: string;
};

const IMG = {
  hero: "/images/product-5.jpg",
  diver: "/images/product-1.jpg",
  chronograph: "/images/product-2.jpg",
  dress: "/images/product-3.jpg",
  gmt: "/images/product-4.jpg",
};

export const WATCHES: Watch[] = [
  {
    id: "mf-01",
    ref: "REF. MF-01",
    name: "Abyssal Diver 40mm",
    category: "Diver",
    price: 1850,
    desc: "Automatic Cal. 8920, 300m depth rating, brushed 316L steel.",
    detailRef: "REF. MF-01 · AUTOMATIC DIVER",
    detailDesc:
      "Engineered for 300-meter depth resistance with a unidirectional ceramic bezel, anti-reflective sapphire crystal, and our regulated Cal. 8920 automatic movement with 72-hour power reserve.",
    img: IMG.diver,
  },
  {
    id: "mf-02",
    ref: "REF. MF-02",
    name: "Meridian Chronograph 41mm",
    category: "Chronograph",
    price: 2450,
    desc: "Column-wheel automatic with slate sunburst dial and sapphire caseback.",
    detailRef: "REF. MF-02 · COLUMN-WHEEL CHRONOGRAPH",
    detailDesc:
      "Column-wheel automatic chronograph featuring a slate sunburst dial, twin recessed sub-dials, and an exhibition sapphire caseback.",
    img: IMG.chronograph,
  },
  {
    id: "mf-03",
    ref: "REF. MF-03",
    name: "Solstice Dress 38mm",
    category: "Dress",
    price: 1620,
    desc: "Ultra-thin manual-wind movement with platinum guilloché dial.",
    detailRef: "REF. MF-03 · ULTRA-THIN DRESS",
    detailDesc:
      "A 7.4mm ultra-thin manual-wind dress timepiece with a platinum-silver guilloché dial and hand-finished steel indices.",
    img: IMG.dress,
  },
  {
    id: "mf-04",
    ref: "REF. MF-04",
    name: "Obsidian GMT 40mm",
    category: "GMT",
    price: 2180,
    desc: "Matte obsidian dial, bronze 24-hour hand, integrated steel bracelet.",
    detailRef: "REF. MF-04 · DUAL-TIME GMT",
    detailDesc:
      "Independent jumping local hour hand, bronze 24-hour GMT indicator, and integrated brushed steel bracelet.",
    img: IMG.gmt,
  },
];

export const HERO_IMG = IMG.hero;

export function getWatch(id?: string | null): Watch {
  return WATCHES.find((w) => w.id === id) ?? WATCHES[0];
}

export function formatPrice(n: number) {
  return `$${n.toLocaleString()}`;
}
