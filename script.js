// Variables 
const btnSignIn = document.getElementById('btn-sign-in');
const btnSignUp = document.getElementById('btn-sign-up');
const forms = document.getElementById('forms');
const sidebar = document.getElementById('sidebar');
const signIn = document.getElementById('sign-in');
const signUp = document.getElementById('sign-up');
const container = document.getElementById("container");
const linkSignIn = document.getElementById("link-sign-in");
const linkSignUp = document.getElementById("link-sign-up");

// Event listeners para los enlaces
// SECCION: Cambiar entre sign in a sign up y viceversa.
linkSignIn.addEventListener('click', () => {
    changeSignUp();
});

linkSignUp.addEventListener('click', () => {
    changeSignIn();
});

// Event listeners para los botones de la sidebar
// SECCION: Cambiar entre sign in y sign up 
btnSignIn.addEventListener('click', () => {
    changeSignIn();
});
btnSignUp.addEventListener('click', () => {
    changeSignUp();
});

//FUNCIONES

// Ver la contraseña
// Mostrar/Ocultar contraseña
document.querySelectorAll('.toggle-password').forEach(icon => {
    icon.addEventListener("click", e => {
        const pass = icon.previousElementSibling;
        
        if(pass.type === "password"){
            pass.type = "text";
            icon.classList.remove('bx-hide');
            icon.classList.add('bx-show-alt');
        }else{
            pass.type = "password";
            icon.classList.remove('bx-show-alt');
            icon.classList.add('bx-hide');
        }
    });
});

//Cambiar entre formularios( animación-rebote)
function changeSignIn(){
    forms.classList.remove('active');
    sidebar.classList.remove('active');
    container.style.animation = "bounce-down 1s ease";
    transition(signIn);
}

function changeSignUp(){
    forms.classList.add('active');
    sidebar.classList.add('active');
    container.style.animation = 'none';
    container.style.animation = "bounce-down 1s ease";
    transition(signUp);
}

//Cambiar de formulario
function transition(parent){
    const children = parent.children;

    Array.from(children).forEach((child) => {
        child.style.opacity = '0';
        child.style.animation = 'none';
    });

    setTimeout(() => {
        Array.from(children).forEach((child, index) => {
            child.style.animation = "slideIn 0.4s ease forwards";
            let delay = (index * 0.05) + 's';
            child.style.animationDelay = delay;
        });
    }, 300);
}

// VALIDACIONES
// ValidaciON del formulario de Login

const formSignIn = document.getElementById('sign-in');

formSignIn.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que se envíe el formulario
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // validacion de los campos
    if (email === '' || password === '') {
        alert('Por favor, completa todos los campos');//campos vacios
        return;//repetir
    }
    
    // alert de inicio de sesion exitoso
    alert('¡Inicio de sesión exitoso! Bienvenido :)');
    // Aquí puedes redirigir o enviar el formulario al servidor
});

// Validacion del formulario-registro
const formSignUp = document.getElementById('sign-up');

formSignUp.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const lastname = document.getElementById('lastname').value;
    const email = document.getElementById('email-register').value;
    const phone = document.getElementById('phone').value;
    const country = document.getElementById('country').value;
    const password = document.getElementById('password-register').value;
    
    if (name === '' || lastname === '' || email === '' || phone === '' || country === '' || password === '') {
        alert('Por favor, completa todos los campos');
        return;
    }
    alert('¡Registro completado exitosamente! Bienvenido ' + name);
});
//PÉNDIENTE VALIDAR EDAD Y CONTRASEÑA 