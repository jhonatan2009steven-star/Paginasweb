// Escucha el evento 'submit' en el formulario de login.
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');

    // Asegurarse de que el formulario existe en la página actual
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            // Previene que el formulario se envíe de la forma tradicional.
            event.preventDefault(); 
            
            // Aquí iría la lógica para validar el usuario y contraseña.
            // Para este ejemplo, simplemente redirigimos a la página de productos.
            console.log('Formulario enviado. Redirigiendo a productos...');
            
            // Redirige al usuario a la página de productos.
            window.location.href = "Ecomarket.html";
        });
    }
});