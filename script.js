function cambio(){
    const fondo = document.getElementById("fondo");
    const containers = document.querySelectorAll(".container-light , .container-dark");
    const buttons = document.querySelectorAll(".button-light , .button-dark");
    
    
    if (fondo.classList.contains("lightBackground")) {
        fondo.classList.remove("lightBackground");
        fondo.classList.add("darkBackground");

        for (i = 0; i < containers.length; i++) {
            containers[i].classList.replace("container-light", "container-dark");
            buttons[i].classList.replace("button-light", "button-dark");
        }

    } else {
        fondo.classList.remove("darkBackground");
        fondo.classList.add("lightBackground");

        for (i = 0; i < containers.length; i++) {
            containers[i].classList.replace("container-dark", "container-light");
            buttons[i].classList.replace("button-dark", "button-light");
        }
    }

}

function texto(){
    document.getElementById("textoUno").innerHTML = "Primer texto cambiado";
    document.getElementById("textoDos").innerHTML = "Segundo texto cambiado";
    document.getElementById("textoTres").innerHTML = "Tercer texto cambiado";
}

function verificarN(){
    const element = document.getElementById("numero");
    if(element.value > 10){
        alert("El numero es mayor a 10");
        // Clear input field after verification
        element.value = "";
    }
}

var usuario = {
    nombre: "Andres.",
    edad: "19.",
    correo: "Andres@uni.com"
}

function miobjeto(){
    const info = document.getElementById("datos");
    info.innerHTML=`nombre: ${usuario.nombre}
    edad: ${usuario.edad} y correo: ${usuario.correo} `
    info.style = "display: block;";
}

clicked = false;

function lista(){
    users = ["miguel","daniel","santi","paula", usuario.nombre];

    if(!clicked){
        for (var i=0; i<users.length; i++){
            document.getElementById("lista").innerHTML +=`<li> ${users[i]} </li>`
        }

        document.getElementById("lista").style = "display: flex; gap: 16px;";

        clicked = true;
    }
}

console.log("%cFixed by DevGoat 🐐", "color: #4aa855ff; font-size: 16px;");