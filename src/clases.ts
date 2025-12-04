class Employed {
    constructor(
        public id: number,
        public nombre: string,
    ) {}

    getDescripcion() {
        console.log(`esta es la descripcion de ${this.nombre}`);
    }
}

class Manager extends Employed {
    constructor(
        id: number,
        nombre: string,
        private subordinates?: Employed,
    ) {
        super(id, nombre);
    }

    addSubordinate(subordinado: Employed) {
        this.subordinates = subordinado;
    }
    getHerrarchy() {
        console.log({
            id: this.id,
            nombre: this.nombre,
            subordinados: this.subordinates,
        });
    }
}

const pedro = new Employed(1, "Pedro");
const henry = new Employed(4, "Henry");

const luis = new Manager(2, "Luis");
const camilo = new Manager(3, "Camilo");

camilo.addSubordinate(pedro);
camilo.addSubordinate(luis);

luis.addSubordinate(pedro);

camilo.getHerrarchy();
