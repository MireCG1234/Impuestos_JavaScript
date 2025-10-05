// Esperar a que cargue el DOM para traerse los elementos uno a uno:
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-impuestos");
  const resultadoDiv = document.getElementById("resultado");

  // Evento para cuando le damos al boton de submit (Calcular)
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Esto es para evitar que la página se recargue automáticamente -->
    // (Método que sirve para evitar que el navegador haga lo que hace por defecto)

    // Obtener todos los valores del formulario:
    const nombre = document.getElementById("nombre").value.trim(); // .trim() = Para quitar los espacios en blanco de delante y atrás.
    const salario = parseFloat(document.getElementById("salario").value);
    const hijos = document.querySelector('input[name="hijos"]:checked').value;
    const b1 = document.querySelector('input[name="b1"]:checked');
    const b2 = document.querySelector('input[name="b2"]:checked');

    // Validación de que el salario no sea negativo
    if (salario < 0) {
      resultadoDiv.innerHTML = `<p style="color:red;">El salario no puede ser negativo.</p>`;
      return;
    }

    // Cálculo salario base por tramos:
    let impuestos = 0;
    if (salario <= 20000) {
      impuestos = 0;
    } else if (salario <= 30000) {
      impuestos = salario * 0.10;
    } else if (salario <= 50000) {
      impuestos = salario * 0.20;
    } else {
      impuestos = salario * 0.38;
    }

    // Reducciones por hijos o por bonificaciones:
    if (hijos === "si") impuestos -= 180;
    if (b1) impuestos -= 355;
    if (b2) impuestos -= 560;

    // Concatenamos el mensaje final:
    let mensaje = "";
    if (nombre) mensaje += `<strong>${nombre}</strong>, `;
    mensaje += `tus impuestos son: <strong>${impuestos.toFixed(2)} €</strong>`; //.toFixed() = nº decimales

    if (impuestos < 0) {
      mensaje += ` (te sale a <span class="positivo">devolver</span>).`;
    } else if (impuestos === 0) {
      mensaje += ` (no pagas nada).`;
    } else {
      mensaje += ` (tienes que <span class="negativo">pagar</span>).`;
    }

    // Mostrar resultado
    resultadoDiv.innerHTML = `<p>${mensaje}</p>`;
  });
});
