let saldo = Number(localStorage.getItem("saldo")) || 0;
let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
let contactos = JSON.parse(localStorage.getItem("contactos")) || [];


function login() {
localStorage.setItem("usuario", usuario.value);
window.location = "menu.html";
}


function actualizarSaldo() {
if (document.getElementById("saldo")) saldo.innerText = saldo;
}


function depositar() {
let monto = Number(document.getElementById("deposito").value);
saldo += monto;
movimientos.push("Depósito: $" + monto);
guardar();
alert("Depósito realizado");
}


function enviarDinero() {
let monto = Number(document.getElementById("monto").value);
if (monto > saldo) return alert("Saldo insuficiente");
saldo -= monto;
movimientos.push("Envío a " + contacto.value + ": $" + monto);
guardar();
alert("Dinero enviado");
}


function agregarContacto() {
let nombre = nuevoContacto.value;
contactos.push(nombre);
guardar();
mostrarContactos();
}


function guardar() {
localStorage.setItem("saldo", saldo);
localStorage.setItem("movimientos", JSON.stringify(movimientos));
localStorage.setItem("contactos", JSON.stringify(contactos));
}


function mostrarContactos() {
if (!listaContactos) return;
listaContactos.innerHTML = "";
contactos.forEach(c => {
let li = document.createElement("li");
li.className = "list-group-item";
li.textContent = c;
listaContactos.appendChild(li);
});
}


function cargarSelectContactos() {
if (!contacto) return;
contactos.forEach(c => {
let option = document.createElement("option");
option.text = c;
contacto.add(option);
});
}


function mostrarMovimientos() {
if (!listaMovimientos) return;
movimientos.forEach(m => {
let li = document.createElement("li");
li.className = "list-group-item";
li.textContent = m;
listaMovimientos.appendChild(li);
});
}


actualizarSaldo();
mostrarContactos();
cargarSelectContactos();
mostrarMovimientos();