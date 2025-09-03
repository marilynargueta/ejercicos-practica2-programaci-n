//ejercicio 1
const texto = "Bienvenidos a la práctica #2";

console.log(",:: Ejercicio Uno ::,");
console.log(texto.toLowerCase());
console.log(texto.toUpperCase());


//Ejercicio 2
console.log("\n\n\n.:: Ejercicios Dos::.");
const frase = "    Hola Mundo      ";
const fraseLimpia = frase.trim();
console.log(fraseLimpia);
 
//Ejercicio 3
console.log("\n\n.:: Ejercicio Tres::.")
const palabra = "HotWheels"
const palabraNueva = palabra.substring(3,9)
console.log(palabraNueva)

//Ejercicio de tarea
console.log("\n\n.:: Ejercicio de tarea::.")
let nombre = "   Patricia Esmeralda Sánchez Guevara   "; 
let nombreLimpio = nombre.trim(); 
let caracteresSinEspacios = nombreLimpio.replace(/\s+/g, "").length;

console.log("Nombre ingresado (limpio):", nombreLimpio);
console.log("Cantidad de caracteres (sin espacios):", caracteresSinEspacios);

