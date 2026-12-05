// navbar.js
document.addEventListener("DOMContentLoaded", function () {
  // Busca el contenedor del navbar en la página
  const navbarContainer = document.getElementById("navbar-container");

  if (navbarContainer) {
    // Carga el archivo navbar.html
    fetch("navbar.html")
      .then((response) => {
        if (!response.ok) throw new Error("No se pudo cargar el navbar");
        return response.text();
      })
      .then((data) => {
        navbarContainer.innerHTML = data;
      })
      .catch((error) => console.error("Error al cargar la navegación:", error));
  }
});

// Función para abrir y cerrar el desplegable
function toggleDropdown(event) {
  event.stopPropagation();
  const dropdown = document.getElementById("restaurantDropdown");
  if (dropdown) {
    dropdown.classList.toggle("show");
  }
}

// Cerrar el menú si se hace clic fuera
window.addEventListener("click", function (e) {
  const dropdown = document.getElementById("restaurantDropdown");
  if (dropdown && dropdown.classList.contains("show")) {
    dropdown.classList.remove("show");
  }
});

// Widget global de atención a clientes Tawk.to
var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
(function () {
  var s1 = document.createElement("script"),
    s0 = document.getElementsByTagName("script")[0];
  s1.async = true;
  s1.src = "https://embed.tawk.to/63b87e22c2f1ac1e202c1e5b/1gm4apeku";
  s1.charset = "UTF-8";
  s1.setAttribute("crossorigin", "*");
  s0.parentNode.insertBefore(s1, s0);
})();