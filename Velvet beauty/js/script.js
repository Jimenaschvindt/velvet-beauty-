const botonEnviar = document.getElementById("botonEnviar");
console.log("JavaScript conectado correctamente");

botonEnviar.addEventListener("click", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const edad = parseInt(document.getElementById("edad").value);
    const productoFavorito = document.getElementById("productoFavorito").value;

    const anioActual = 2026;
    const anioNacimiento = anioActual - edad;

    const mensaje = "¡Hola " + nombre + "! Tenés aproximadamente " +
    edad + " años y naciste en " + anioNacimiento +
    ". Tu producto de maquillaje favorito es " + productoFavorito +
    ". ¡Gracias por visitar Velvet Beauty!";

    document.getElementById("resultado").textContent = mensaje;

    console.log(mensaje);

    alert("¡Gracias por completar nuestros datos, " + nombre + "!");
});