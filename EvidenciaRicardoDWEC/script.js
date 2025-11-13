
//variables de cada tipo
let mensaje = "Generador de usuarios"; 
let numeroUsuarios = 5; 
let activarLog = true; 
let listaUsuarios = [];
let fecha = new Date(); 

//clase usuario
class Usuario {
constructor(nombre, edad, activo, email) {
this.nombre = nombre;
this.edad = edad;
this.activo = activo;
this.email = email;

//esto es para la fecha
this.fechaRegistro = new Date().toLocaleDateString();
}

//metodo presentar usuario
presentar() {
return `Nombre: ${this.nombre} | Edad: ${this.edad} | Estado: ${this.activo ? "activo" : "Inactivo"}`;
}
}

//funcion que genera los usuarios
function generarUsuarios(cantidad) {
listaUsuarios = [];

//bucle for
for (let i = 0; i < cantidad; i++) {

// variables con distintos operadores
let edad = Math.floor(Math.random() * 50) + 18; 
let activo = edad % 2 === 0;
let nombre = "Usuario" + (i + 1); 
let email = `user${i + 1}@mail.com`;

//un objeto usuario y lo meto en el array
const nuevoUsuario = new Usuario(nombre, edad, activo, email);

listaUsuarios.push(nuevoUsuario);
}

//aqui muestro el log opcional
if (activarLog) console.log(listaUsuarios);

//funcion mostrar tarjetas (la llamo)
mostrarTarjetas();
}

function mostrarTarjetas() {
const contenedor = document.getElementById("contenedor-tarjetas");
contenedor.innerHTML = "";

//recorro la lista de usuarios
listaUsuarios.forEach((usuario) => {

//crear elementos del DOM dinámicamente 
const tarjeta = document.createElement("div");
tarjeta.classList.add("tarjeta");


const titulo = document.createElement("h2");
titulo.textContent = usuario.nombre;

const edad = document.createElement("p");
edad.textContent = `Edad: ${usuario.edad}`;

const estado = document.createElement("p");

//bloque de condicionales
switch (usuario.activo) {
case true:

// aqui modifico el DOM usando style 
// esto es basicamente para saber si el usuario esta activo se pone verde y si no pues rojo
estado.textContent = "Estado: activo";
estado.style.color = "green";
break;
case false:
estado.textContent = "Estado: Inactivo";
estado.style.color = "red";
break;
}

const correo = document.createElement("p");
correo.textContent = `Email: ${usuario.email}`;

const fecha = document.createElement("p");
fecha.textContent = `Registrado el: ${usuario.fechaRegistro}`;


//inserto el usuario en la tarjeta
tarjeta.appendChild(titulo);
tarjeta.appendChild(edad);
tarjeta.appendChild(estado);
tarjeta.appendChild(correo);
tarjeta.appendChild(fecha);

contenedor.appendChild(tarjeta);
});
}

//evento para que funcione el boton
document.getElementById("generar-btn").addEventListener("click", () => {

//prompt para el usuario
let cantidad = Number(prompt("¿Cuántos usuarios quieres generar?")) || 0;

//validacion para que no se meta un numero negativo o 0
if (cantidad <= 0) {
alert("Introduce un número válido.");
return;
}

generarUsuarios(cantidad);
});