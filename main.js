
let button = document.getElementById("btnInisioSesion")

button.addEventListener("click", function(){

    funtionAlert();

});

function funtionAlert(){
    alert("Inicio de sesion exitoso");
}


let a = document.querySelectorAll(".apartados");
let titulo = document.getElementById("titulo");

a.forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault(); 
        titulo.innerText = link.innerText; 
    });
});


let buttonsRet = document.querySelectorAll(".btn_main_4");

buttonsRet.forEach(boton => {
  boton.addEventListener("click", () => {
    cambiarInner(boton);
  });
});

function cambiarInner(button) {
  button.innerText = "No Disponible";
  button.style.backgroundColor = "red";
  button.style.boxShadow = "2px 2px 0 black";
}

