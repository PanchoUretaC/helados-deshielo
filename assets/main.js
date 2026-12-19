// Clave pública de https://web3forms.com. Identifica a qué correo llegan los
// mensajes sin mostrarlo en la página. No es secreta: puede estar en el repo.
const ACCESS_KEY = "003e7f88-71ff-48e4-b6d8-34fef710e1eb";

const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");
const estado = document.getElementById("estado");
const boton = formulario.querySelector("button[type=submit]");

// "Pedir lúcuma" deja el sabor anotado, sin borrar lo que ya se escribió.
document.querySelectorAll("[data-sabor]").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    const linea = `Quiero pedir: ${enlace.dataset.sabor}`;
    if (mensaje.value.includes(linea)) return;
    mensaje.value = mensaje.value.trim() ? `${mensaje.value.trimEnd()}\n${linea}` : linea;
  });
});

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  if (!ACCESS_KEY) {
    estado.textContent = "El formulario todavía no está activo, así que tu mensaje no se envió.";
    return;
  }

  const datos = Object.fromEntries(new FormData(formulario));
  datos.access_key = ACCESS_KEY;
  datos.subject = `Deshielo: ${datos.motivo}`;
  datos.from_name = "Web Deshielo";

  boton.disabled = true;
  boton.textContent = "Enviando…";
  estado.textContent = "";

  try {
    const respuesta = await fetch(formulario.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(datos),
    });
    const resultado = await respuesta.json();
    if (!respuesta.ok || !resultado.success) throw new Error(resultado.message);
    formulario.reset();
    estado.textContent = "Mensaje enviado. Te responderemos por correo.";
  } catch (error) {
    console.error("No se pudo enviar el formulario:", error);
    estado.textContent = "No pudimos enviar tu mensaje. Revisa tu conexión e inténtalo de nuevo.";
  } finally {
    boton.disabled = false;
    boton.textContent = "Enviar mensaje";
  }
});
