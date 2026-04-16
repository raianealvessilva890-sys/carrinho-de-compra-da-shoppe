import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("🛍️ Welcome to MegaStore Cart!!");

//criando dois itens
const item1 = await createItem("Blusa feminina", 35.99, 1);
const item2 = await createItem("Fone de ouvido bluetooth", 59.99, 3);

// criando novos itens com nomes e valores diferentes
const product1 = await createItem("PlayStation 5", 4599.90, 1);
const product2 = await createItem("Xbox Series X", 3999.90, 2);

// adicionei dois itens ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);

await cartService.displaycart(myCart);
// deletei dois itens do carrinho
// await cartService.deleteItem(myCart, item2.name);
// await cartService.deleteItem(myCart, item1.name);
await cartService.calculateTotal(myCart);
