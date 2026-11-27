document.addEventListener("DOMContentLoaded", () => {
  const hamburgerButton = document.querySelector(".menu");
  const mainNav = document.getElementById("main-nav");

  if (hamburgerButton && mainNav) {
    hamburgerButton.addEventListener("click", () => {
      const isExpanded = hamburgerButton.getAttribute("aria-expanded") === "true";
      hamburgerButton.setAttribute("aria-expanded", String(!isExpanded));
      mainNav.classList.toggle("nav-open");
    });

    document.addEventListener("click", (event) => {
      if (
        !mainNav.contains(event.target) &&
        !hamburgerButton.contains(event.target) &&
        mainNav.classList.contains("nav-open")
      ) {
        hamburgerButton.setAttribute("aria-expanded", "false");
        mainNav.classList.remove("nav-open");
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768) {
        mainNav.classList.remove("nav-open");
        hamburgerButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Carga de fotos de la galería
  const RUTA_JSON = "data/fotos-salon.json";
  const LOTE_INICIAL = 12;
  const INCREMENTO = 12;

  let fotosSalon = [];
  let categoriaActual = "todas";
  let cantidadVisible = LOTE_INICIAL;

  const gridEl = document.getElementById("galeria-grid");
  const estadoEl = document.getElementById("galeria-estado");
  const btnVerMas = document.getElementById("btn-ver-mas");
  const botonesFiltros = document.querySelectorAll(".filtro-btn");

  if (!gridEl) return;

  function setEstado(mensaje) {
    if (estadoEl) {
      estadoEl.textContent = mensaje;
    }
  }

  function obtenerFotosFiltradas() {
    if (categoriaActual === "todas") {
      return fotosSalon;
    }
    return fotosSalon.filter((foto) => foto.categoria === categoriaActual);
  }

  function crearTarjetaFoto(foto, indice) {
    const figure = document.createElement("figure");
    figure.className = "galeria-item";

    const img = document.createElement("img");
    img.src = foto.src;
    img.alt = foto.alt || "";
    img.width = foto.width || 1200;
    img.height = foto.height || 800;
    img.decoding = "async";
    if (indice >= 4) {
      img.loading = "lazy";
    }

    const figcaption = document.createElement("figcaption");
    figcaption.textContent = foto.caption || "";

    figure.append(img, figcaption);
    return figure;
  }

  function renderizarGaleria() {
    const filtradas = obtenerFotosFiltradas();
    const visibles = filtradas.slice(0, cantidadVisible);

    gridEl.innerHTML = "";

    if (filtradas.length === 0) {
      setEstado("");
      gridEl.innerHTML = "<p>No hay fotos en esta categoría por el momento.</p>";
      if (btnVerMas) {
        btnVerMas.hidden = true;
        btnVerMas.style.display = "none";
      }
      return;
    }

    const fragmento = document.createDocumentFragment();
    visibles.forEach((foto, idx) => {
      fragmento.appendChild(crearTarjetaFoto(foto, idx));
    });
    gridEl.appendChild(fragmento);

    setEstado(`Mostrando ${visibles.length} de ${filtradas.length} fotos`);

    const quedanPorMostrar = cantidadVisible < filtradas.length;
    if (btnVerMas) {
      btnVerMas.hidden = !quedanPorMostrar;
      btnVerMas.style.display = quedanPorMostrar ? "inline-block" : "none";
      if (quedanPorMostrar) {
        const restantes = filtradas.length - cantidadVisible;
        btnVerMas.textContent = `Ver más fotos (${restantes} restantes)`;
      }
    }
  }

  async function initGaleria() {
    setEstado("Cargando galería...");
    if (btnVerMas) {
      btnVerMas.hidden = true;
      btnVerMas.style.display = "none";
    }

    try {
      const respuesta = await fetch(RUTA_JSON);
      if (!respuesta.ok) {
        throw new Error(`Error HTTP ${respuesta.status}`);
      }
      fotosSalon = await respuesta.json();
      renderizarGaleria();
    } catch (error) {
      console.error("No se pudo cargar el JSON de fotos:", error);
      setEstado("");
      gridEl.innerHTML = "<p>No se pudieron cargar las fotos en este momento.</p>";
    }
  }

  if (btnVerMas) {
    btnVerMas.addEventListener("click", () => {
      cantidadVisible += INCREMENTO;
      renderizarGaleria();
    });
  }

  botonesFiltros.forEach((btn) => {
    btn.addEventListener("click", () => {
      botonesFiltros.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      categoriaActual = btn.dataset.categoria;
      cantidadVisible = LOTE_INICIAL;
      renderizarGaleria();
    });
  });

  initGaleria();
});