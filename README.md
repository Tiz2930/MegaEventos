# 🎉 Mega Eventos Olavarría

Sitio web oficial de **Mega Eventos Olavarría**, un salón de fiestas infantiles pensado para celebrar cumpleaños y eventos especiales con juegos, ambientación colorida, promos a medida y atención personalizada en **Av. Ituzaingó 3657, Olavarría, Provincia de Buenos Aires**.

---

## ✨ Características principales

* **Diseño Mobile First:** Construido primero para dispositivos móviles y escalado de forma progresiva a tablets y escritorio con **Flexbox** y **CSS Grid**.
* **Identidad visual festiva:** Tipografías expresivas (*Lilita One*, *Pacifico* y *Nunito Sans*), paleta de colores vibrantes y separadores de sección con ondas (`SVG waves`).
* **Configurador interactivo ("Armá tu cumple"):** Permite ajustar un presupuesto estimado, recibir recomendaciones de promos y sumar o quitar decoración temática y extras con cálculo en vivo y envío directo por WhatsApp.
* **Galería filtrable dinámica:** Carga las fotografías desde `data/fotos-salon.json` con filtros por categoría (*Todas*, *Salón*, *Eventos*, *Decoración*, *Extras*) y paginación progresiva.
* **Reseñas dinámicas y formulario de contacto:** Renderizado de opiniones (`opiniones.js`) y formulario de consultas (`contacto.html`) con integración a EmailJS y alertas con SweetAlert2.
* **Contacto directo por WhatsApp:** Botón flotante (`position: fixed`) y accesos directos con mensaje preconfigurado para consultar fechas y presupuestos al instante.

---

## 🛠️ Tecnologías utilizadas

* **HTML5:** Estructura semántica, metadatos SEO / Open Graph y datos estructurados (`JSON-LD`) para cada vista.
* **CSS3:** Diseño *Mobile First*, *CSS Grid*, *Flexbox*, transiciones y *media queries*.
* **JavaScript (Vanilla):** Interactividad del menú móvil (`script.js`), configurador de cumpleaños (`armaTuCumple.js`) y renderizado de reseñas (`opiniones.js`).
* **JSON:** Base de datos estática de imágenes de la galería (`data/fotos-salon.json`).
* **SVG Inline:** Ondas decorativas e íconos vectoriales nítidos en cualquier resolución.
* **Google Fonts & Librerías:** *Lilita One*, *Nunito Sans*, *Pacifico*, EmailJS y SweetAlert2.

---

## 📂 Estructura del proyecto

```text
mega-eventos-olavarria/
├── README.md
└── src/
    ├── index.html
    ├── armaTuCumple.html
    ├── contacto.html
    ├── galeria.html
    ├── promos.html
    ├── css/
    │   └── style.css
    ├── data/
    │   └── fotos-salon.json
    ├── img/
    │   ├── decoracion/
    │   ├── eventos/
    │   ├── extras/
    │   ├── opiniones-icon/
    │   ├── salon/
    │   ├── cascadaChocolate.webp
    │   ├── corona.webp
    │   ├── Decoracion.webp
    │   ├── esclamacionPromo1.webp
    │   ├── esclamacionPromo2.webp
    │   ├── favicon-32x32.png
    │   ├── logo.webp
    │   ├── meriendaSaludable.webp
    │   ├── montaña.webp
    │   ├── partyDonuts.webp
    │   ├── seguridad.webp
    │   ├── social.webp
    │   ├── star.webp
    │   ├── tallerSlime.webp
    │   └── torta.webp
    └── js/
        ├── armaTuCumple.js
        ├── opiniones.js
        └── script.js
```
[cite: 1]

---

## 🎨 Paleta de colores

| Color | Hex | Uso principal |
| :--- | :--- | :--- |
| Azul Marino | `#19365D` | Títulos principales, textos destacados y footer |
| Violeta | `#A438B8` | Acentos de marca, botones y detalles decorativos |
| Amarillo | `#FFD447` | Llamados a la acción (CTA) y detalles festivos |
| Celeste Claro | `#DDF3FC` | Fondo de la sección *Conocé el salón* |
| Celeste | `#39A9E8` | Detalles gráficos y ondas decorativas |
| Blanco | `#FFFFFF` | Fondo base, ondas divisorias y contraste limpio |

---

## 🚀 Cómo ejecutarlo localmente

1. Cloná o descargá este repositorio:
   ```bash
   git clone https://github.com/Tiz2930/MegaEventos.git
   ```
2. Abrí la carpeta en tu editor de código (por ejemplo, VS Code).
3. Ejecutá un servidor local (como **Live Server** en VS Code) apuntando a la carpeta `src` para que carguen correctamente las peticiones `fetch` de `data/fotos-salon.json` y los scripts.

---

## ☁️ Despliegue en Vercel

1. Subí el proyecto a **GitHub**, **GitLab** o **Bitbucket**.
2. Ingresá a **Vercel** y seleccioná **Add New → Project**.
3. Importá el repositorio y en **Root Directory** elegí `src` (dejando **Framework Preset** en `Other` y sin **Build Command**).
4. Hacé clic en **Deploy**.

---

## 📱 Contacto

* **Ubicación:** Av. Ituzaingó 3657, Olavarría, Provincia de Buenos Aires, Argentina.
* **WhatsApp:** [2284 612081 — Consultar para organizar mi fiesta](https://wa.me/5492284612081?text=Hola!%20Quiero%20m%C3%A1s%20info%20para%20organizar%20mi%20fiesta%20en%20Mega%20Eventos)
* **Instagram:** [@megaeventos.olav](https://www.instagram.com/megaeventos.olav/?hl=en)
* **Facebook:** [Mega Eventos Olavarría](https://www.facebook.com/megaeventoolavarria/?locale=es_LA)

© 2026 Mega Eventos Olavarría. Todos los derechos reservados.