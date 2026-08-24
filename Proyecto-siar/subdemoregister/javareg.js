
const form = document.getElementById("registerForm");
const mensaje = document.getElementById("mensaje");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const rol = document.getElementById("rol").value;
    const identificacion = document.getElementById("identificacion").value.trim();
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    mensaje.innerHTML = "";

    if(password !== confirmPassword){

        mensaje.innerHTML =
        "<div class='error'>Las contraseñas no coinciden.</div>";

        return;
    }

    const usuario = {
        rol,
        identificacion,
        nombre,
        correo,
        password
    };

    try{

        const respuesta = await fetch(
            "http://localhost:3000/usuarios",
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(usuario)
            }
        );

        if(!respuesta.ok){
            throw new Error();
        }

        mensaje.innerHTML =
        "<div class='success'>Usuario registrado correctamente.</div>";

        form.reset();

    }catch(error){

        mensaje.innerHTML =
        "<div class='error'>Error al registrar el usuario.</div>";

        console.error(error);

    }

});

