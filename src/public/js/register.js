// 1. Agregamos 'async' a la función del evento
registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(registerForm);
  const data = Object.fromEntries(formData.entries());
  data.terms = formData.get('terms') !== null; // Convertimos a booleano

  // 2. Bloqueamos el botón para evitar dobles clics
  const submitBtn = document.getElementById('submitBtn');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Creando cuenta...';

  try {
    // 3. Usamos 'await' para esperar la respuesta del servidor
    const response = await fetch('https://mibackend-production-c925.up.railway.app/user/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    });

    // 4. Convertimos la respuesta a JSON
    const result = await response.json();

    // 5. Verificamos si el servidor respondió con un error (ej. 400 o 500)
    if (!response.ok) {
      throw new Error(result.message || 'Error en el registro');
    }

    // --- SI TODO SALE BIEN ---
    console.log("Éxito:", result);
    
    // Mostrar mensaje de éxito y ocultar/limpiar formulario
    const successMessage = document.getElementById('registerSuccess');
    successMessage.hidden = false;
    registerForm.reset();

  } catch (error) {
    // --- SI HAY UN ERROR (de red o del servidor) ---
    console.error("Error capturado:", error);
    alert(error.message || 'Hubo un problema de conexión. Intenta de nuevo.');
    
  } finally {
    // 6. Pase lo que pase, volvemos a habilitar el botón
    submitBtn.disabled = false;
    submitBtn.textContent = 'Crear cuenta';
  }
});


