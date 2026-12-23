import type products from "./products.json";

export type Product = (typeof products)[number];
export interface BagLine {
  slug: string;
  size: number;
  qty: number;
}
export interface ShopState {
  bag: BagLine[];
  ready: boolean;
  add(slug: string, size: number): void;
  update(row: BagLine, delta: number): void;
  openFinder(): void;
}
