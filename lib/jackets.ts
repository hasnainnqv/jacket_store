export type Jacket = {
  id: string;
  colorName: string;
  shell: string;
  rib: string;
  stripe: string;
  zipper: string;
  originalPrice: number;
  salePrice: number;
  inStock: boolean;
  note: string;
  /** Drop photo paths here later, e.g. ["/jackets/black-front.jpg"]. */
  photos: ["lib/jacket_3_open.png" | "lib/jacket_3_closed.png"];
};

export const PRODUCT_NAME = "Nike Windrunner Jacket";

export const SIZES = ["S", "M", "L", "XL"] as const;

export const jackets: Jacket[] = [
  {
    id: "black",
    colorName: "Black",
    shell: "#232326",
    rib: "#101012",
    stripe: "#d6ff3f",
    zipper: "#d5d5d5",
    originalPrice: 24500,
    salePrice: 16900,
    inStock: true,
    note: "Matte black shell, volt sleeve flash. The only color still on the rail.",
    photos: ["lib/jacket_3_open.png", "lib/jacket_3_closed.png"],
  },
  {
    id: "red",
    colorName: "University Red",
    shell: "#d3122f",
    rib: "#6d0818",
    stripe: "#f4efe4",
    zipper: "#1a1a1a",
    originalPrice: 24500,
    salePrice: 16900,
    inStock: false,
    note: "Game-day red. Sold through — still here so you can turn it and look.",
    photos: ["lib/jacket_3_open.png", "lib/jacket_3_closed.png"],
  },
  {
    id: "navy",
    colorName: "Midnight Navy",
    shell: "#16304c",
    rib: "#0b1828",
    stripe: "#9ec2ff",
    zipper: "#ececec",
    originalPrice: 26000,
    salePrice: 17500,
    inStock: false,
    note: "Deep navy for late trains and early miles. Out of stock.",
    photos: ["lib/jacket_3_open.png", "lib/jacket_3_closed.png"],
  },
];

export function rupees(amount: number) {
  return `Rs ${amount.toLocaleString("en-PK")}`;
}

export function discountPercent(original: number, sale: number) {
  return Math.round(((original - sale) / original) * 100);
}
