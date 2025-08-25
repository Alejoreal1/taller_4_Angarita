

// 1. Función que recibe un número y retorna el cuadrado como promesa
async function cuadrado(numero: number): Promise<number> {
    return numero * numero;
}

// Prueba
const resultadoCuadrado = cuadrado(5);
console.log("Resultado cuadrado:", resultadoCuadrado); 



// 2. Función resultado que retorna promesa con setTimeout
function resultado(): Promise<number> {
    return new Promise((resolver) => {
        setTimeout(() => {
            resolver(8);
        }, 6000);
    });
}

// Prueba
const promesaResultado = resultado();
console.log("Resultado función resultado:", promesaResultado);
// Imprime: Promesa


// 3. Función cuadradoAsincrono usando Async-Await
async function cuadradoAsincrono() {
    const valor = await resultado();
    const cuadrado = valor * valor;
    console.log("Resultado cuadradoAsincrono:", cuadrado); 
    // Imprime un número (64)
}

cuadradoAsincrono();


// 4. Respuestas teóricas
// a) Usamos la cláusula "async".
// b) Usamos la cláusula "await".
// c) La condición es que "await" solo se puede usar dentro de una función marcada como "async".




// 1. Clase Coche
class Coche {
    public marca: string;
    private modelo: string;

    constructor(marca: string, modelo: string) {
        this.marca = marca;
        this.modelo = modelo;
    }

    encender(): void {
        console.log(`El coche ${this.marca} está encendido.`);
    }

    static informacion(): void {
        console.log("Un coche es un vehículo de cuatro ruedas.");
    }
}

// Instancia de Coche
const miCoche = new Coche("Toyota", "Corolla");
miCoche.encender();
Coche.informacion();


// 2. Clase Robot
class Robot {
    public nombre: string;
    public color: string;
    private energia: number;
    private activo: boolean;

    constructor(nombre: string, color: string) {
        this.nombre = nombre;
        this.color = color;
        this.energia = 100;
        this.activo = false;
    }

    activar(): void {
        this.activo = true;
        console.log(`${this.nombre} está activado.`);
    }

    trabajar(): void {
        if (this.activo && this.energia > 0) {
            this.energia -= 10;
            console.log(`${this.nombre} está trabajando. Energía restante: ${this.energia}`);
        } else {
            console.log(`${this.nombre} no puede trabajar.`);
        }
    }

    static descripcion(): void {
        console.log("Un robot es una máquina programable.");
    }

    static tipos(): void {
        console.log("Tipos: industriales, domésticos, de servicio.");
    }
}

// Instancia de Robot
const miRobot = new Robot("R2D2", "Blanco");
miRobot.activar();
miRobot.trabajar();
Robot.descripcion();
Robot.tipos();


// 3. Clase PC
class PC {
    public procesador: string;
    public ram: number;
    private almacenamiento: number;
    private marca: string;

    constructor(procesador: string, ram: number, almacenamiento: number, marca: string) {
        this.procesador = procesador;
        this.ram = ram;
        this.almacenamiento = almacenamiento;
        this.marca = marca;
    }

    encender(): void {
        console.log(`La PC ${this.marca} con procesador ${this.procesador} está encendida.`);
    }

    apagar(): void {
        console.log(`La PC ${this.marca} está apagada.`);
    }

    static descripcion(): void {
        console.log("Una PC es una computadora personal.");
    }

    static usos(): void {
        console.log("Usos: trabajo, juegos, programación, etc.");
    }
}

// Instancia de PC
const miPC = new PC("Intel i7", 16, 512, "Dell");
miPC.encender();
miPC.apagar();
PC.descripcion();
PC.usos();
