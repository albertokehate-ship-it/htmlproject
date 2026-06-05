const modal = document.getElementById("modal");

const abrir = document.getElementById("abrirModal");

const fechar = document.querySelector(".fechar");

abrir.onclick = function(){
    modal.style.display = "block";
}

fechar.onclick = function(){
    modal.style.display = "none";
}

window.onclick = function(event){

    if(event.target == modal){
        modal.style.display = "none";
    }

}