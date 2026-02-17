// ejerciio #1 Codificar un ejercicio donde el objetivo codifique 5 atributos
class Persona {

    public nombre: string;
    public apellido: string;
    public telefono: string;
    public correo: string;
    private codIdentificacion: string;

    constructor(nombre: string, apellido: string, telefono: string, correo: string, codIdentificacion: string) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.telefono = telefono;
        this.correo = correo;
        this.codIdentificacion = codIdentificacion;
    }
}

// Crear objeto
let persona1 = new Persona(
    "Alejandro ",
    "Molina",
    "7777-8888",
    "alejandro@email.com",
    "ID12345"
);

// Imprimir atributos (sin métodos)
console.log("Nombre: " + persona1.nombre);
console.log("Apellido: " + persona1.apellido);
console.log("Teléfono: " + persona1.telefono);
console.log("Correo: " + persona1.correo);

// Esto dará error porque es privado
//console.log("Código: " + persona1.codIdentificacion);


//ejrcicio #2 donde se evalué el precio a pagar por un producto
class producto {
    public nombre: string;
    public precio: number;
    public cantidad: number;
   
    constructor(nombre: string, precio: number, cantidad: number){
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad; 
    }
}
  
//crear objeto 
let producto1 = new producto(
    "laptop",
    1000,
    2


)

//calcular precio total
let precioTotal = producto1.precio * producto1.cantidad;
console.log("El precio total a pagar por" + producto1.nombre + "es:" + precioTotal);


//ejercicio #3Codifique un Ejercicio en el cual se pueda verificar la edad de una persona
//utilizando solamente la fecha de nacimiento
class PersonaEdad {
    public nombre: string;
    public fechaNacimiento: Date;
    constructor(nombre: string, fechaNacimiento: Date) {
        this.nombre = nombre;
        this.fechaNacimiento = fechaNacimiento;
    }

    public calcularEdad(): number {
        const hoy = new Date();
        let edad = hoy.getFullYear()- this.fechaNacimiento.getFullYear();
        const mes = hoy.getMonth()- this.fechaNacimiento.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < this.fechaNacimiento.getDate())) {
            edad --;
        }
    } 
} 
 
// Crear objeto
let persona2 = new PersonaEdad(
    "Maria",
    new Date(1990, 5, 15)

)

  
//calcular edad
let edadPersona2 = persona2.calcularEdad();
console.log("La edad de" + persona2.nombre + "es" + edadPersona2);





