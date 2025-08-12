function validarFormulario() {
    var nombre = document.getElementById("nombre").value;
    var email = document.getElementById("email").value;
    var mensaje = document.getElementById("mensaje").value;
    if (nombre === "" || email === "" || mensaje === "") {
        alert("todos los campos son abligatorios");
        return false;
    }
    alert("Formulario enviado correctamente. ");
    return true;
}