// Para adicionar uma cafeteria: inclua ela em `cafeterias` e os itens provados em `itens`.
// Notas de 0 a 10. O site calcula as médias, o total e a posição sozinho.
// Foto da cafeteria: salve a imagem em public/fotos/ e coloque o nome do arquivo em `foto`.
// As fotos atuais são a foto principal de cada lugar no Google Maps. Sem foto, o site mostra os ícones dos itens provados.

import type { IconeChave } from "@/components/Icone";

export type Cafeteria = { nome: string; mapa: string; foto?: string };

export type Item = {
  cafeteria: string;
  item: string;
  sabor: number;
  valor: number;
  aparencia: number;
  data: string; // AAAA-MM-DD
  icone?: IconeChave;
};

export const cafeterias: Cafeteria[] = [
  { nome: "Ami Café", foto: "ami-cafe.webp", mapa: "https://www.google.com/maps/search/?api=1&query=Ami+Caf%C3%A9&query_place_id=ChIJadojiO9ZzpQRCmm1b-Wo0W0" },
  { nome: "Ça-va Café", foto: "ca-va-cafe.webp", mapa: "https://www.google.com/maps/search/?api=1&query=%C3%87a-Va+Caf%C3%A9&query_place_id=ChIJzWgwX2tZzpQR5RS1sjpBmJc" },
  { nome: "Casa dos Salgados", foto: "casa-dos-salgados.webp", mapa: "https://www.google.com/maps/search/?api=1&query=Casa+dos+Salgados&query_place_id=ChIJjd3jcABZzpQRu9Nt3CUHQYk" },
  { nome: "Caffè Latte Piccolo", foto: "caffe-latte-piccolo.webp", mapa: "https://www.google.com/maps/search/?api=1&query=Piccolo+Paulista&query_place_id=ChIJ_3SgNQBZzpQRN43vbOdA57w" },
  { nome: "Starbucks Top Center", foto: "starbucks-top-center.webp", mapa: "https://www.google.com/maps/search/?api=1&query=Starbucks+Top+Center&query_place_id=ChIJm0A6h7hZzpQR9KDgcv4DQsI" },
  { nome: "Starbucks Pamplona", foto: "starbucks-pamplona.webp", mapa: "https://www.google.com/maps/search/?api=1&query=Starbucks&query_place_id=ChIJoaJyxihZzpQRE7O5XHCX-dU" },
  { nome: "Méqui 1000", foto: "mequi-1000.webp", mapa: "https://www.google.com/maps/search/?api=1&query=M%C3%A9qui+1000&query_place_id=ChIJwaQnpt1ZzpQRBoMnzqeUKFs" },
  { nome: "Cacau Show", foto: "cacau-show.webp", mapa: "https://www.google.com/maps/search/?api=1&query=Cacau+Show&query_place_id=ChIJffRXbM1ZzpQRKjc3SE6crKM" },
  { nome: "We Coffee", foto: "we-coffee.webp", mapa: "https://www.google.com/maps/search/?api=1&query=We+Coffee+Av.+Paulista&query_place_id=ChIJFyihjgJZzpQR8KrMuM3EzZ4" },
];

export const itens: Item[] = [
  { cafeteria: "Cacau Show", item: "Café", sabor: 10, valor: 8, aparencia: 7, data: "2026-09-02" },
  { cafeteria: "Cacau Show", item: "Croissant", sabor: 8, valor: 5, aparencia: 3, data: "2026-09-02" },
  { cafeteria: "We Coffee", item: "Café", sabor: 5, valor: 6, aparencia: 2, data: "2026-09-02" },
  { cafeteria: "We Coffee", item: "Choux", sabor: 8, valor: 6, aparencia: 7, data: "2026-09-02" },
  { cafeteria: "Starbucks Top Center", item: "Latte de caramelo maltado", sabor: 8, valor: 7, aparencia: 7, data: "2026-09-02" },
  { cafeteria: "Starbucks Top Center", item: "Pão de queijo", sabor: 8, valor: 7, aparencia: 7, data: "2026-09-02" },
  { cafeteria: "Ami Café", item: "Cookie de nozes com chocolate branco", sabor: 9, valor: 9, aparencia: 8.5, data: "2026-09-04" },
  { cafeteria: "Ami Café", item: "Pão com tomate e queijo", sabor: 10, valor: 8.5, aparencia: 10, data: "2026-09-04" },
  { cafeteria: "Méqui 1000", item: "Queijo quente", sabor: 8, valor: 10, aparencia: 5, data: "2026-09-09" },
  { cafeteria: "Méqui 1000", item: "Café com leite", sabor: 6, valor: 9, aparencia: 7, data: "2026-09-09" },
  { cafeteria: "Méqui 1000", item: "Pão de queijo", sabor: 4, valor: 8, aparencia: 6, data: "2026-09-09" },
  { cafeteria: "Méqui 1000", item: "Croissant de chocolate", sabor: 8, valor: 6, aparencia: 9, data: "2026-09-09" },
  { cafeteria: "Caffè Latte Piccolo", item: "Cappuccino", sabor: 8, valor: 6, aparencia: 10, data: "2026-09-14" },
  { cafeteria: "Caffè Latte Piccolo", item: "Empanada de carne", sabor: 10, valor: 8.5, aparencia: 10, data: "2026-09-14" },
  { cafeteria: "Caffè Latte Piccolo", item: "Pão de queijo", sabor: 7, valor: 5, aparencia: 8, data: "2026-09-18" },
  { cafeteria: "Caffè Latte Piccolo", item: "Brownie", sabor: 8.5, valor: 7, aparencia: 9, data: "2026-09-18" },
  { cafeteria: "Starbucks Pamplona", item: "Coxinha de frango", sabor: 9, valor: 5, aparencia: 5, data: "2026-09-21" },
  { cafeteria: "Starbucks Pamplona", item: "Frappuccino de caramelo com café", sabor: 9, valor: 6, aparencia: 10, data: "2026-09-21" },
  { cafeteria: "Casa dos Salgados", item: "Coxinha de carne seca", sabor: 7, valor: 10, aparencia: 8, data: "2026-09-21" },
  { cafeteria: "Casa dos Salgados", item: "Cannoli de Leite Ninho", sabor: 8, valor: 10, aparencia: 8, data: "2026-09-21" },
  { cafeteria: "Ça-va Café", item: "Cappuccino", sabor: 9, valor: 8, aparencia: 9, data: "2026-09-28" },
  { cafeteria: "Ça-va Café", item: "Queijo quente", sabor: 9.5, valor: 10, aparencia: 9, data: "2026-09-28" },
  { cafeteria: "Ça-va Café", item: "Pain au chocolat", sabor: 9.5, valor: 8, aparencia: 10, data: "2026-09-28" },
];
