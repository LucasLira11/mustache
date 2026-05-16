import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";
import p5 from "@/assets/p5.jpg";
import p6 from "@/assets/p6.jpg";

export type Product = {
  id: string;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  image: string;
  tag?: string;
  category: string;
};

export const products: Product[] = [
  { id: "1", name: "Jaqueta Jeans Oversized 90s", brand: "Levi's Vintage", price: 289, oldPrice: 420, image: p1, tag: "Peça Única", category: "Jaquetas" },
  { id: "2", name: "Camiseta Retrô 90 Olive", brand: "Sportif", price: 119, image: p2, tag: "Garimpo", category: "Camisas" },
  { id: "3", name: "Bomber Couro Marrom", brand: "Schott NYC", price: 549, oldPrice: 890, image: p3, tag: "Premium", category: "Jaquetas" },
  { id: "4", name: "Tricô Oversized Cru", brand: "COS Vintage", price: 219, image: p4, tag: "Feminino", category: "Feminino" },
  { id: "5", name: "Calça Veludo Cotelê Verde", brand: "Workwear", price: 199, image: p5, category: "Vintage" },
  { id: "6", name: "Camisa Seda Estampada", brand: "Resort 70s", price: 169, oldPrice: 240, image: p6, tag: "Único", category: "Vintage" },
];

export const categories = [
  "Camisas", "Jaquetas", "Vintage", "Streetwear", "Oversized", "Feminino", "Masculino",
];
