# 🎉 Mega Eventos Olavarría

Sitio web oficial de **Mega Eventos Olavarría**, un salón de fiestas infantiles pensado para celebrar cumpleaños y eventos especiales con juegos, ambientación colorida y atención personalizada en Olavarría, Buenos Aires.

## ✨ Características principales

* **Diseño Mobile First:** Desarrollado prioritariamente para dispositivos móviles y adaptado de forma progresiva a tablets y pantallas de escritorio mediante **Flexbox** y **CSS Grid**.
* **Identidad visual festiva:** Tipografías expresivas (`Lilita One`, `Pacifico` y `Nunito Sans`), paleta de colores vibrantes y separadores de sección con ondas (`SVG waves`).
* **Navegación fluida:** Encabezado adaptable con menú hamburguesa en móviles y navegación completa en escritorio.
* **Galería adaptativa del salón:** Grilla de imágenes optimizada (`object-fit: cover`) que destaca la fotografía principal y organiza la sección en dos columnas en pantallas grandes.
* **Conversión directa por WhatsApp:** Botón flotante accesible (`position: fixed`) con mensaje preconfigurado para consultar fechas y presupuestos al instante.

## 🛠️ Tecnologías utilizadas

* **HTML5:** Estructura semántica, accesible y optimizada para SEO local.
* **CSS3:** Estilos personalizados con enfoque *Mobile First*, **CSS Grid**, **Flexbox**, degradados de contraste y transiciones suaves.
* **JavaScript (Vanilla):** Interactividad del menú móvil y comportamiento dinámico.
* **SVG Inline:** Ondas decorativas e íconos vectoriales nítidos en cualquier resolución.
* **Google Fonts:** `Lilita One`, `Nunito Sans` y `Pacifico`.

## 📂 Estructura del proyecto

Estructura estática lista para desplegar directamente en **Vercel** (sin carpeta `src/` ni paso de compilación):

```text
mega-eventos-olavarria/
├── index.html          # Página principal
├── galeria.html        # Galería completa del salón
├── css/
│   └── styles.css      # Hoja de estilos principal (Mobile First + Media Queries)
├── js/
│   └── main.js         # Lógica del menú hamburguesa e interacciones
├── img/                # Logos, fotografías del salón e íconos SVG
│   ├── star.svg
│   ├── salon1.jpeg
│   ├── salon3.jpeg
│   └── salon4.jpeg
└── README.md           # Documentación del proyecto
```

## 🎨 Paleta de colores

| Color | Hex | Uso principal |
| :--- | :--- | :--- |
| Azul Marino | `#19365D` | Títulos principales, textos destacados y footer |
| Violeta | `#A438B8` | Acentos de marca, ubicación y botones secundarios |
| Amarillo | `#FFD447` | Llamados a la acción (CTA) y detalles festivos |
| Celeste Claro | `#DDF3FC` | Fondo de la sección *Conocé el salón* |
| Blanco | `#FFFFFF` | Fondo base, ondas divisorias y contraste limpio |

## 🚀 Cómo ejecutarlo localmente

1. Cloná o descargá este repositorio:
   ```bash
   git clone https://github.com/tu-usuario/mega-eventos-olavarria.git
   ```
2. Abrí la carpeta en tu editor de código (por ejemplo, VS Code).
3. Abrí `index.html` en tu navegador o usá la extensión **Live Server** para previsualizar cambios en tiempo real.

## ☁️ Despliegue en Vercel

1. Subí el repositorio a **GitHub**, **GitLab** o **Bitbucket**.
2. Ingresá a [Vercel](https://vercel.com/) y seleccioná **Add New → Project**.
3. Importá el repositorio dejando la configuración por defecto (**Framework Preset:** `Other`, sin *Build Command* y usando la raíz como directorio).
4. Hacé clic en **Deploy**.

## 📱 Contacto

* **Ubicación:** Olavarría, Provincia de Buenos Aires, Argentina.
* **WhatsApp:** [Consultar para organizar mi fiesta](https://wa.me/5492284612081?text=Hola!%20Quiero%20m%C3%A1s%20info%20para%20organizar%20mi%20fiesta%20en%20Mega%20Eventos)

---

© 2026 **Mega Eventos Olavarría**. Todos los derechos reservados.