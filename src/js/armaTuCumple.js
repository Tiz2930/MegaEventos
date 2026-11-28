(function () {
    const TELEFONO_WSP = "5492284612081";
    const PRECIO_DECO_EXTRA = 50000;
    const SENA_RESERVA = 30000;

    const PROMOS = [
        {
            id: "promo-1",
            nombre: "Promo 1",
            precio: 150000,
            incluyeDeco: false,
            incluyeSlime: false,
            detalle: "2 hs y media de salón · Atención de mesas · Atención de niños · Tarjeta digital · Maquillaje artístico"
        },
        {
            id: "promo-2",
            nombre: "Promo 2",
            precio: 190000,
            incluyeDeco: false,
            incluyeSlime: false,
            detalle: "Todo lo de Promo 1 + Globos · Piñata · Sorpresitas"
        },
        {
            id: "promo-3",
            nombre: "Promo 3",
            precio: 210000,
            incluyeDeco: false,
            incluyeSlime: false,
            detalle: "Todo lo de Promo 1 y 2 + Panchos para los niños · Snacks · Gaseosas"
        },
        {
            id: "promo-4",
            nombre: "Promo 4",
            precio: 270000,
            incluyeDeco: true,
            incluyeSlime: false,
            detalle: "Todo lo de Promo 1, 2 y 3 + Cascada de chocolate · Decoración temática a elección"
        },
        {
            id: "promo-slime",
            nombre: "Promo Taller de Slime",
            precio: 230000,
            incluyeDeco: true,
            incluyeSlime: true,
            detalle: "2 hs y media de salón · Atención de niños y adultos · Decoración temática a elección · Taller de slime"
        }
    ];

    const EXTRAS = [
        { id: "taller-slime", nombre: "Taller de Slime", precio: 40000, bloqueaConSlime: true },
        { id: "cascada-chocolate", nombre: "Cascada de Chocolate", precio: 70000, bloqueaConPromo4: true },
        { id: "party-donuts", nombre: "Party Donuts", precio: 70000 },
        { id: "merienda-saludable", nombre: "Merienda Saludable (cereales, frutas, aguas saborizadas)", precio: 50000 }
    ];

    const contenedorPromos = document.getElementById("contenedor-promos");
    const contenedorExtras = document.getElementById("contenedor-extras");
    const checkDeco = document.getElementById("incluir-decoracion");
    const bloqueTematica = document.getElementById("bloque-tematica");
    const inputTematica = document.getElementById("tematica-elegida");
    const avisoDeco = document.getElementById("aviso-deco");
    const resumenDetalle = document.getElementById("resumen-detalle");
    const totalEstimadoEl = document.getElementById("total-estimado");
    const form = document.getElementById("form-armar-cumple");

    if (!contenedorPromos || !contenedorExtras || !form) {
        console.warn("Faltan elementos del configurador en armaTuCumple.html");
        return;
    }

    const formatoARS = new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
    });

    function renderOpciones() {
        contenedorPromos.innerHTML = PROMOS.map(function (promo, index) {
            return (
                '<label class="opcion-card">' +
                '<input type="radio" name="promo" value="' + promo.id + '" ' + (index === 0 ? "checked" : "") + ">" +
                '<div class="opcion-info">' +
                '<div class="opcion-top">' +
                "<strong>" + promo.nombre + "</strong>" +
                '<span class="opcion-precio">' + formatoARS.format(promo.precio) + "</span>" +
                "</div>" +
                '<p class="opcion-desc">' + promo.detalle + "</p>" +
                "</div>" +
                "</label>"
            );
        }).join("");

        contenedorExtras.innerHTML = EXTRAS.map(function (extra) {
            return (
                '<label class="opcion-card" data-extra-id="' + extra.id + '">' +
                '<input type="checkbox" name="extras" value="' + extra.id + '">' +
                '<div class="opcion-info">' +
                '<div class="opcion-top">' +
                "<strong>" + extra.nombre + "</strong>" +
                '<span class="opcion-precio">+' + formatoARS.format(extra.precio) + "</span>" +
                "</div>" +
                "</div>" +
                "</label>"
            );
        }).join("");
    }

    function obtenerPromoSeleccionada() {
        const marcada = form.querySelector('input[name="promo"]:checked');
        const idMarcado = marcada ? marcada.value : "promo-1";
        return PROMOS.find(function (p) { return p.id === idMarcado; }) || PROMOS[0];
    }

    function obtenerExtrasSeleccionados(promo) {
        const checkboxes = Array.from(form.querySelectorAll('input[name="extras"]'));
        return EXTRAS.filter(function (extra) {
            const cb = checkboxes.find(function (el) { return el.value === extra.id; });
            const card = cb ? cb.closest(".opcion-card") : null;
            const yaIncluidoEnPromo =
                (extra.bloqueaConSlime && promo.incluyeSlime) ||
                (extra.bloqueaConPromo4 && promo.id === "promo-4");

            if (cb) {
                cb.disabled = yaIncluidoEnPromo;
                if (yaIncluidoEnPromo) {
                    cb.checked = false;
                }
            }
            if (card) {
                card.classList.toggle("opcion-incluida", yaIncluidoEnPromo);
            }

            return Boolean(cb && cb.checked && !yaIncluidoEnPromo);
        });
    }

    function actualizarResumen() {
        const promo = obtenerPromoSeleccionada();
        const extrasElegidos = obtenerExtrasSeleccionados(promo);

        if (promo.incluyeDeco) {
            checkDeco.checked = true;
            bloqueTematica.hidden = false;
            bloqueTematica.style.display = "block";
            avisoDeco.innerHTML = "<strong>" + promo.nombre + "</strong> ya incluye <strong>Decoración temática a elección</strong> sin costo adicional.";
        } else {
            bloqueTematica.hidden = !checkDeco.checked;
            bloqueTematica.style.display = checkDeco.checked ? "block" : "none";
            avisoDeco.innerHTML = "Decoración temática opcional: <strong>+" + formatoARS.format(PRECIO_DECO_EXTRA) + "</strong>.";
        }

        let total = promo.precio;
        const costoDeco = promo.incluyeDeco ? 0 : (checkDeco.checked ? PRECIO_DECO_EXTRA : 0);
        total += costoDeco;

        for (let i = 0; i < extrasElegidos.length; i++) {
            total += extrasElegidos[i].precio;
        }

        const tematicaTexto = inputTematica.value.trim();
        let htmlResumen =
            '<div class="resumen-item">' +
            "<span><strong>" + promo.nombre + "</strong></span>" +
            "<span>" + formatoARS.format(promo.precio) + "</span>" +
            "</div>" +
            '<p class="resumen-sub">' + promo.detalle + "</p>";

        if (promo.incluyeDeco || checkDeco.checked) {
            const etiquetaDeco = tematicaTexto ? ": <em>" + tematicaTexto + "</em>" : "";
            const valorDeco = promo.incluyeDeco ? "Incluida" : formatoARS.format(costoDeco);
            htmlResumen +=
                '<div class="resumen-item">' +
                "<span>Decoración temática" + etiquetaDeco + "</span>" +
                "<span>" + valorDeco + "</span>" +
                "</div>";
        }

        for (let j = 0; j < extrasElegidos.length; j++) {
            htmlResumen +=
                '<div class="resumen-item">' +
                "<span>Extra: " + extrasElegidos[j].nombre + "</span>" +
                "<span>" + formatoARS.format(extrasElegidos[j].precio) + "</span>" +
                "</div>";
        }

        resumenDetalle.innerHTML = htmlResumen;
        if (totalEstimadoEl) {
            totalEstimadoEl.textContent = formatoARS.format(total);
        }

        return {
            promo: promo,
            extrasElegidos: extrasElegidos,
            incluyeDeco: promo.incluyeDeco || checkDeco.checked,
            costoDeco: costoDeco,
            tematicaTexto: tematicaTexto,
            total: total
        };
    }

    form.addEventListener("change", actualizarResumen);
    inputTematica.addEventListener("input", actualizarResumen);

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const estado = actualizarResumen();
        const nombre = document.getElementById("nombre-cliente").value.trim();
        const cumpleanero = document.getElementById("cumpleanero").value.trim();
        const fecha = document.getElementById("fecha-cumple").value;
        const horario = document.getElementById("horario-cumple").value;
        const notas = document.getElementById("notas-adicionales").value.trim();

        if (!nombre || !fecha) {
            alert("Completá tu nombre y la fecha estimada del cumpleaños.");
            return;
        }

        const fechaFormateada = fecha.split("-").reverse().join("/");

        const lineas = [
            "¡Hola Mega Eventos Olavarría! Quiero armar mi cumpleaños:",
            "",
            "• *Promo elegida:* " + estado.promo.nombre + " (" + formatoARS.format(estado.promo.precio) + ")"
        ];

        if (estado.incluyeDeco) {
            const detalleDeco = estado.promo.incluyeDeco ? "incluida en promo" : formatoARS.format(estado.costoDeco);
            lineas.push("• *Decoración temática:* " + (estado.tematicaTexto || "A definir") + " (" + detalleDeco + ")");
        }

        if (estado.extrasElegidos.length > 0) {
            const listaExtras = estado.extrasElegidos
                .map(function (e) { return e.nombre + " (" + formatoARS.format(e.precio) + ")"; })
                .join(", ");
            lineas.push("• *Extras:* " + listaExtras);
        }

        lineas.push("• *Total estimado:* " + formatoARS.format(estado.total));
        lineas.push("• *Seña de reserva:* " + formatoARS.format(SENA_RESERVA));
        lineas.push("", "*Datos del festejo:*");
        lineas.push("- Contacto: " + nombre);
        if (cumpleanero) lineas.push("- Cumpleañero/a: " + cumpleanero);
        lineas.push("- Fecha estimada: " + fechaFormateada);
        if (horario) lineas.push("- Turno/horario: " + horario);
        if (notas) lineas.push("- Comentarios: " + notas);

        const urlWsp = "https://wa.me/" + TELEFONO_WSP + "?text=" + encodeURIComponent(lineas.join("\n"));
        window.location.href = urlWsp;
    });

    renderOpciones();
    actualizarResumen();
})();