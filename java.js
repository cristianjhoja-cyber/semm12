// java.js
function cargarPagina(pagina) {
  const cont = document.getElementById('contenido');
  // Intentamos cargar con fetch (requiere que sirvas el proyecto desde un servidor local o remoto)
  fetch(pagina)
    .then(response => {
      if (!response.ok) throw new Error('No se pudo cargar la página');
      return response.text();
    })
    .then(html => {
      cont.innerHTML = html;
      // Si quieres ejecutar scripts que vengan con la página cargada, podrías evaluarlos aquí.
      // Por simplicidad no se ejecutan scripts embebidos.
      // cerrar menu si está en móvil:
      const check = document.getElementById('check');
      if (check) check.checked = false;
    })
    .catch(err => {
      // Fallback: navegar a la página (útil si no funciona fetch)
      console.error('Error al cargar con fetch:', err);
      window.location.href = pagina;
    });
}

// Al cargar la página principal, podemos precargar "inicio.html" opcionalmente:
document.addEventListener('DOMContentLoaded', () => {
  // cargarPagina('inicio.html'); // descomenta si quieres que se cargue automáticamente
});
