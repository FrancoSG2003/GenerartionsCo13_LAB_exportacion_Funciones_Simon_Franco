const Producto = require("./Producto");
const Usuario = require("./usuario");
const Carrito = require("./carrito");
const {esEmailValido} = require("./utilidades");

const simon = new Usuario("Simon Franco", "simonfrancoguisado@gmail.com", true);

console.log("email valido?", esEmailValido(simon.email));

const mouse = new Producto("Logitech g203", 120000, "perifericos", 2);

const teclado = new Producto("VSG Quasar", 230000, "perifericos", 5);


const carrito = new Carrito(simon);

console.log(carrito.agregar(mouse,2));
console.log(carrito.agregar(teclado,4));
console.log(carrito.agregar(teclado,8));

console.log(carrito.recibo());