if(localStorage.getItem('auth') !== 'true'){
    window.location.href = 'index.html';
}

function logout(){
    localStorage.removeItem('auth');
    window.location.href = 'index.html';
}

const botao = document.querySelector('#enviar');
    botao.addEventListener('click' , () => {
        alert('Formulário Enviado');
    }, {once: true})
