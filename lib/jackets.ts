import type { StaticImageData } from "next/image";
import front from "./jacket_1_front.png";
import back from "./jacket_2_back.png";
import open from "./jacket_3_open.png";
import studioFront from "./Screenshot 2026-12-19 205053.png";
import studioAngle from "./Screenshot 2026-12-19 205156.png";

export type Jacket = {
  id: string;
  colorName: string;
  /** Yellow shell. */
  shell: string;
  /** Black rib, collar, and hem. */
  rib: string;
  /** Black body panels. */
  panel: string;
  stripe: string;
  zipper: string;
  originalPrice: number;
  salePrice: number;
  inStock: boolean;
  note: string;
};

export type JacketView = {
  id: string;
  label: string;
  kind: "model" | "photo";
  image?: StaticImageData;
  alt: string;
};

export const PRODUCT_NAME = "Nike Yellow Black Jacket";

export const SIZES = ["S", "M", "L", "XL"] as const;

/** The only jacket with photos. Front, back, open, and the 3D stills. */
export const jacket: Jacket = {
  id: "yellow-black",
  colorName: "Yellow / Black",
  shell: "#f0c31a",
  rib: "#141416",
  panel: "#2a2c31",
  stripe: "#f0c31a",
  zipper: "#111214",
  originalPrice: 24500,
  salePrice: 16900,
  inStock: true,
  note: "Yellow front, black back, color-block sleeves. Turn the 3D shell, or step through the photos of this one jacket.",
};

export const views: JacketView[] = [
  // {
  //   id: "studio",
  //   label: "3D",
  //   kind: "model",
  //   alt: "Interactive 3D view of the yellow and black jacket",
  // },
  {
    id: "front",
    label: "Front",
    kind: "photo",
    image: front,
    alt: "Yellow front of the jacket with a black zipper and swoosh",
  },
  {
    id: "back",
    label: "Back",
    kind: "photo",
    image: back,
    alt: "Black back with yellow sleeves and the N mark",
  },
  {
    id: "open",
    label: "Open",
    kind: "photo",
    image: open,
    alt: "Jacket opened to show the yellow body and black panels",
  },
  {
    id: "form",
    label: "3D front",
    kind: "photo",
    image: studioFront,
    alt: "3D front render of the yellow and black jacket",
  },
  {
    id: "angle",
    label: "3D angle",
    kind: "photo",
    image: studioAngle,
    alt: "3D three-quarter render of the yellow and black jacket",
  },
];

export function rupees(amount: number) {
  return `Rs ${amount.toLocaleString("en-PK")}`;
}

export function discountPercent(original: number, sale: number) {
  return Math.round(((original - sale) / original) * 100);
}
