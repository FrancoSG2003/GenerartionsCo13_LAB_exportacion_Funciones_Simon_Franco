class Usuario {
    constructor(nombre, email, esVip) {
        this.nombre = nombre;
        this.email = email;
        this.esVip = esVip;
    }

    saludo() {
        console.log(`Hola ${this.nombre}`)
    }
}

module.exports = Usuario;