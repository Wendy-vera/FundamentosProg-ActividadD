/*1. Factura de compra simple

let nombre = prompt("ingresa el nombre del producto ");
let precio = parseInt(prompt("ingresa el precio del producto "));
let cantidad = parseInt(prompt("Ingrese la cantidad de producto"));
let total = precio * cantidad
console.log("total a pagar por " + cantidad, nombre + " es " + total);
*/

/*2. Salario semanal

let horas = parseInt(prompt("ingresa la cantidad de horas trabajadas"));
let precio = parseInt(prompt("Ingrese el valor por hora"));
let trabajo = horas * precio;
let semanal = trabajo * 7;
console.log("Por dia recibe un pago de " + trabajo + " y a la semana " + semanal);
*/

/* 3.Promedio de edad en un grupo

let edad1 = parseInt(prompt("Ingrese la primera edad"));
let edad2 = parseInt(prompt("Ingrese la segunda edad"));
let edad3 = parseInt(prompt("Ingrese la tercera edad"));
let edad4 = parseInt(prompt("Ingrese la cuarta edad"));

let sum = edad1 + edad2 + edad3 + edad4
let media = sum / 4;
console.log("El promedio de las cuatro edades es " + media)
*/

/*4. Consumo de gasolina

let kilometros = parseInt(prompt("Ingrese la cantidad de kilometros recorridos"));
let Consumo = parseInt(prompt("Ingrese el consumo por kilometro"));
let litros = Consumo / kilometros
console.log("La cantidad de litros concumidos son " + litros)
*/

/*5. Tiempo de viaje

let kilometros = parseInt(prompt("Ingrese la cantidad de kilometros recorridos"));
let velocidad = parseInt(prompt("Ingrese la velocidad"));
let tiempo = kilometros /  velocidad;

console.log("El tiempo del viaje es de "+ tiempo + " horas")
*/

/*6. Conversión de minutos a horas y minutos

let minutos = parseInt(prompt("Ingresa los minutos:"));

let horas = minutos / 60

console.log(minutos + " minutos equivalen a " + horas + " horas");
*/

/*7. Cálculo de descuento simple
*/
let precio= parseInt(prompt("Ingrese el precio del producto:"));
let descuento = precio * 0.10;
let total = precio - descuento;

console.log("El producto cuenta con 10% de descuento por lo tanto vale" + total);