let listaDeAmigos = [];

function agregarAmigo() {
    //  el nombre selecsionado 
    let nombreDeAmigo = document.getElementById('amigo').value;
    // si no escrives nada 
    if (nombreDeAmigo === "") {
        alert("por favor ingresa un nombre");
    } else {
        listaDeAmigos.push(nombreDeAmigo);
         let lista = document.getElementById('listaAmigos');
         //un nombre abajo del otro 
         lista.innerHTML += `<li> ${nombreDeAmigo} </li>`;
        console.log(listaDeAmigos);
    }
    limpiarLista();
    return;
}

function limpiarLista() {
    let nombre = document.getElementById('amigo');
    nombre.value = "";
}

function verificaAmigos() {
    if (listaDeAmigos.length === 0) {
        alert('no hay amigos en tu lista');
    } else {
        alert('argrga algunos amigos');
    }
} 

function sortearAmigo() {
   let amigoSecretro = Math.floor(Math.random ()* listaDeAmigos.length); 
   console.log(amigoSecretro);
   let amigoSorteado = document.getElementById('resultado');
   amigoSorteado.innerHTML = `Tu amigo secreto es ${listaDeAmigos[amigoSecretro]}`;
}

sortearAmigo();
agregarAmigo();
verificaAmigos();
