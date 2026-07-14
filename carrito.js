const {formatearPrecio, calcularDescuento } = require("./utilidades");

class Carrito {
    constructor(usuario) {
        this.usuario = usuario;
        this.items = [];
    }

    agregar(producto, cantidad) {
        if (producto.hayStock(cantidad) === true) {
            this.items.push({
                producto: producto,
                cantidad: cantidad
            });
            return "Producto agregado al carrito \n";
        } else {
            return "Lo sentimos, no tenemos stock en el momento\n ";
        }
    }

    subtotal() {
        let subtotal = 0;

        for (let i = 0; i < this.items.length; i++) {
            subtotal += this.items[i].producto.precio * this.items[i].cantidad;
        }
        return subtotal;
    }

    total() {
        let subtotal = this.subtotal();

        if (this.usuario.esVip === true){
            return calcularDescuento(subtotal, 10);
        } else {
            return subtotal;
        }
    }

    recibo() {
        let recibo = "";

        recibo += this.usuario.saludo() + "\n";

        for (let i = 0; i < this.items.length; i++) {
            let producto = this.items[i].producto;
            let cantidad = this.items[i].cantidad;
            let valor = producto.precio * cantidad;

            recibo += `producto: ${producto.nombre} | Cantidad: ${cantidad} | valor: ${formatearPrecio(valor)}\n `
        }

        recibo += `\n Total: ${formatearPrecio(this.total())}`;

        return recibo;
    }
}

module.exports = Carrito;