let perfis = document.getElementById('perfis');
    let caneta = document.getElementById('caneta');
    let listaPerfis = document.querySelector('.lista1');
    let titulo1 = document.getElementById('titulo1');
    let titulo2 = document.getElementById('titulo2');
function gerenciarPerfil(number) {



    if(titulo2.classList.contains('TituloPerfil')) {
        titulo2.classList.remove('TituloPerfil');
        titulo1.classList.add('TituloPerfil');
        caneta.classList.remove('editar-ghost');
        listaPerfis.classList.toggle('travada');
        
    } else {
        titulo1.classList.remove('TituloPerfil');
        titulo2.classList.add('TituloPerfil');
        caneta.classList.add('editar-ghost');
        listaPerfis.classList.toggle('travada');
    }
}

function adicionarPerfil() {

}

function redirecionarFoto() {
   
        window.location.href = 'escolherfoto.html'; 
}