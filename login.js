function login(){
    const user = document.getElementById('user').value;
    const pass = document.getElementById('password').value;

    const usuariovalido = 'Admin';
    const senhavalida = 'admin123'

    if (user === usuariovalido && pass === senhavalida){
        localStorage.setItem('auth', 'true');
        window.location.href = 'home.html';
    }else{
        document.getElementById('msgerror').style.display = 'block';
    }
}
document.addEventListener('keypress', function(e) {
    if(e.key === 'Enter'){
        login(); 
    }
});


