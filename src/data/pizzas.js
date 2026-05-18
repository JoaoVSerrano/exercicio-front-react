import calabresaImage from "../assets/pizzacala2.jpg";
import mucarelaImage from "../assets/pizzamuca.jpg";
import portuguesaImage from "../assets/pizzaport.jpg";

export const pizzas = [
  {
    id: "calabresa",
    sabor: "Calabresa",
    preco: 45,
    imagem: calabresaImage,
    alt: "Pizza de calabresa com cebola",
    descricao:
      "Pizza tradicional com calabresa fatiada, cebola fresca e orégano.",
    ingredientes: [
      "Molho de tomate",
      "Muçarela",
      "Calabresa fatiada",
      "Cebola",
      "Orégano",
    ],
  },
  {
    id: "mucarela",
    sabor: "Muçarela",
    preco: 50,
    imagem: mucarelaImage,
    alt: "Pizza de muçarela com tomate e orégano",
    descricao:
      "Pizza clássica com bastante muçarela, tomate e finalização leve de orégano.",
    ingredientes: ["Molho de tomate", "Muçarela", "Tomate", "Orégano", "Azeitona"],
  },
  {
    id: "portuguesa",
    sabor: "Portuguesa",
    preco: 55,
    imagem: portuguesaImage,
    alt: "Pizza portuguesa com presunto, ovo e cebola",
    descricao:
      "Pizza recheada com presunto, ovo, cebola e combinação mais completa de sabores.",
    ingredientes: ["Molho de tomate", "Muçarela", "Presunto", "Ovo", "Cebola"],
  },
];

export const heroImages = {
  principal: portuguesaImage,
  secundaria: calabresaImage,
  terciaria: mucarelaImage,
};
