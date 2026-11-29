document.addEventListener("DOMContentLoaded", () => {
    const TELEFONO_WHATSAPP = "5492284612081";
    const DESCUENTO_WEB = 0.05;
    const PRESUPUESTO_MINIMO = 150000;
    const PRESUPUESTO_MAXIMO = 500000;
    const PRESUPUESTO_INICIAL = 260000;

    const CATALOGO = {
        promos: [
            {
                id: "promo-1",
                nombre: "Promo 1",
                precio: 150000,
                detalle: "2 hs y media de salón, atención de mesas, atención de niños, tarjeta digital y maquillaje artístico",
                incluyeIds: [],
                aclaracionExtra: ""
            },
            {
                id: "promo-2",
                nombre: "Promo 2",
                precio: 190000,
                detalle: "Todo lo de Promo 1 + globos, piñata y sorpresitas",
                incluyeIds: [],
                aclaracionExtra: "Incluye todo lo de Promo 1 + globos, piñata y sorpresitas."
            },
            {
                id: "promo-3",
                nombre: "Promo 3",
                precio: 210000,
                detalle: "Todo lo de Promo 1 y 2 + panchos para los niños, snacks y gaseosas",
                incluyeIds: [],
                aclaracionExtra: "Incluye todo lo de Promo 1 y 2 + panchos, snacks y gaseosas."
            },
            {
                id: "promo-4",
                nombre: "Promo 4",
                precio: 270000,
                detalle: "Todo lo de Promo 1, 2 y 3 + cascada de chocolate y decoración temática a elección",
                incluyeIds: ["promo-1", "promo-2", "promo-3", "deco-tematica", "extra-cascada"],
                aclaracionExtra: "Ya incluye Promo 1, Promo 2, Promo 3, Cascada de chocolate y Decoración temática sin cargo adicional."
            },
            {
                id: "promo-slime",
                nombre: "Promo Taller de Slime",
                precio: 230000,
                detalle: "2 hs y media de salón, atención de niños y adultos, decoración temática a elección y taller de slime",
                incluyeIds: ["deco-tematica", "extra-slime"],
                aclaracionExtra: "Ya incluye Decoración temática y Taller de slime sin cargo adicional."
            }
        ],
        decoracion: [
            {
                id: "deco-tematica",
                nombre: "Decoración temática",
                precio: 50000,
                detalle: "Ambientación temática para agregar a cualquiera de tus promos"
            }
        ],
        extras: [
            {
                id: "extra-slime",
                nombre: "Taller de slime",
                precio: 40000,
                detalle: "Actividad extra para sumar a tu promo"
            },
            {
                id: "extra-cascada",
                nombre: "Cascada de chocolate",
                precio: 70000,
                detalle: "Cascada de chocolate extra para tu fiesta"
            },
            {
                id: "extra-donuts",
                nombre: "Party donuts",
                precio: 70000,
                detalle: "Donuts extra para sumar a la mesa"
            },
            {
                id: "extra-merienda-saludable",
                nombre: "Merienda saludable",
                precio: 50000,
                detalle: "Cereales, frutas y aguas saborizadas"
            }
        ]
    };

    const PROMO_IDS = new Set(CATALOGO.promos.map((p) => p.id));

    const elRango = document.getElementById("rango-presupuesto");
    const elValorPresupuesto = document.getElementById("valor-presupuesto");
    const elResumenPresupuesto = document.getElementById("resumen-presupuesto");
    const elListaPromos = document.getElementById("lista-promos");
    const elListaDecoracion = document.getElementById("lista-decoracion");
    const elListaExtras = document.getElementById("lista-extras");
    const elResumenItems = document.getElementById("resumen-items");
    const elTotalArmado = document.getElementById("total-armado");
    const elEstadoPresupuesto = document.getElementById("estado-presupuesto");
    const elBtnWhatsapp = document.getElementById("btn-whatsapp");
    const elNombre = document.getElementById("nombre-cliente");
    const elFecha = document.getElementById("fecha-cliente");

    if (!elRango || !elListaPromos || !elListaDecoracion || !elListaExtras || !elBtnWhatsapp) {
        console.error("Faltan elementos requeridos en armaTuCumple.html");
        return;
    }

    elRango.min = String(PRESUPUESTO_MINIMO);
    elRango.max = String(PRESUPUESTO_MAXIMO);
    elRango.step = "5000";
    if (!elRango.dataset.inicializado) {
        elRango.value = String(PRESUPUESTO_INICIAL);
        elRango.dataset.inicializado = "true";
    }

    const estado = {
        presupuesto: Math.max(PRESUPUESTO_MINIMO, Number(elRango.value) || PRESUPUESTO_INICIAL),
        seleccionados: new Set()
    };

    function formatoARS(monto) {
        return new Intl.NumberFormat("es-AR", {
            style: "currency",
            currency: "ARS",
            maximumFractionDigits: 0
        }).format(Math.round(monto));
    }

    function precioConDescuento(precioOriginal) {
        return Math.round(Number(precioOriginal) * (1 - DESCUENTO_WEB));
    }

    function obtenerTodosLosItems() {
        const base = [
            ...CATALOGO.promos.map((item) => ({ ...item, categoria: "Promo" })),
            ...CATALOGO.decoracion.map((item) => ({ ...item, categoria: "Decoración" })),
            ...CATALOGO.extras.map((item) => ({ ...item, categoria: "Extra" }))
        ];

        return base.map((item) => {
            const precioOriginal = Number(item.precio) || 0;
            return {
                ...item,
                precioOriginal,
                precioFinal: precioConDescuento(precioOriginal)
            };
        });
    }

    function alternarSeleccion(itemId) {
        const esPromo = PROMO_IDS.has(itemId);

        if (estado.seleccionados.has(itemId)) {
            estado.seleccionados.delete(itemId);
        } else {
            if (esPromo) {
                PROMO_IDS.forEach((idPromo) => estado.seleccionados.delete(idPromo));
            }
            estado.seleccionados.add(itemId);
        }

        actualizarUI();
    }

    // Función pura: no modifica estado.seleccionados
    function obtenerIncluidosPorPromos(todosLosItems) {
        const mapaIncluidos = new Map();

        CATALOGO.promos.forEach((promo) => {
            if (estado.seleccionados.has(promo.id) && Array.isArray(promo.incluyeIds)) {
                promo.incluyeIds.forEach((idIncluido) => {
                    if (idIncluido === promo.id) return;
                    if (!mapaIncluidos.has(idIncluido)) {
                        const itemRef = todosLosItems.find((i) => i.id === idIncluido);
                        if (itemRef) {
                            mapaIncluidos.set(idIncluido, {
                                item: itemRef,
                                promoNombre: promo.nombre
                            });
                        }
                    }
                });
            }
        });

        return mapaIncluidos;
    }

    function tienePromoSeleccionada() {
        return Array.from(PROMO_IDS).some((idPromo) => estado.seleccionados.has(idPromo));
    }

    function renderGrupo(itemsConPrecio, contenedor, mapaIncluidos, hayPromoElegida) {
        contenedor.innerHTML = "";

        itemsConPrecio.forEach((item) => {
            const esPromo = PROMO_IDS.has(item.id);
            const infoIncluido = mapaIncluidos.get(item.id);
            const yaVieneIncluido = Boolean(infoIncluido);
            const seleccionado = !yaVieneIncluido && estado.seleccionados.has(item.id);
            const recomendado =
                !yaVieneIncluido &&
                item.precioFinal <= estado.presupuesto &&
                (!esPromo || !hayPromoElegida);

            const card = document.createElement("div");
            card.className = [
                "card-opcion",
                seleccionado ? "card-opcion--activa" : "",
                recomendado ? "card-opcion--recomendada" : "",
                yaVieneIncluido ? "card-opcion--incluida" : ""
            ]
                .filter(Boolean)
                .join(" ");

            const textoAclaracion = yaVieneIncluido
                ? `<p class="card-opcion__aclaracion">✓ Ya viene incluido en <strong>${infoIncluido.promoNombre}</strong>.</p>`
                : item.aclaracionExtra
                    ? `<p class="card-opcion__aclaracion">ℹ ${item.aclaracionExtra}</p>`
                    : "";

            const htmlPrecio = yaVieneIncluido
                ? "<strong>Incluido ($0)</strong>"
                : `
          <div class="precio-descuento">
            <del class="precio-tachado">${formatoARS(item.precioOriginal)}</del>
            <strong>${formatoARS(item.precioFinal)}</strong>
            <span class="badge-off">5% OFF</span>
          </div>
        `;

            card.innerHTML = `
        <div class="card-opcion__info">
          <div class="card-opcion__top">
            <h3>${item.nombre}</h3>
            ${recomendado ? '<span class="badge-recom">Recomendado</span>' : ""}
            ${yaVieneIncluido ? '<span class="badge-incluido">Incluido</span>' : ""}
          </div>
          <p>${item.detalle}</p>
          ${textoAclaracion}
          ${htmlPrecio}
        </div>
        <button type="button" class="btn-toggle" ${yaVieneIncluido ? "disabled" : ""}>
          ${yaVieneIncluido ? "Incluido" : seleccionado ? "Quitar" : "Agregar"}
        </button>
      `;

            const btn = card.querySelector(".btn-toggle");
            if (!yaVieneIncluido) {
                btn.addEventListener("click", () => alternarSeleccion(item.id));
            }

            contenedor.appendChild(card);
        });
    }

    function obtenerSeleccionCobrada(todosLosItems, mapaIncluidos) {
        return todosLosItems.filter(
            (item) => !mapaIncluidos.has(item.id) && estado.seleccionados.has(item.id)
        );
    }

    function actualizarResumen(todosLosItems, mapaIncluidos) {
        const elegidos = obtenerSeleccionCobrada(todosLosItems, mapaIncluidos);
        const total = elegidos.reduce((acc, item) => acc + item.precioFinal, 0);

        if (elValorPresupuesto) elValorPresupuesto.textContent = formatoARS(estado.presupuesto);
        if (elResumenPresupuesto) elResumenPresupuesto.textContent = formatoARS(estado.presupuesto);
        if (elTotalArmado) elTotalArmado.textContent = formatoARS(total);

        if (elResumenItems) {
            const incluidosLista = Array.from(mapaIncluidos.values());

            if (elegidos.length === 0 && incluidosLista.length === 0) {
                elResumenItems.innerHTML = '<li class="resumen-vacio">Todavía no agregaste opciones (5% OFF aplicado).</li>';
            } else {
                const htmlElegidos = elegidos.map(
                    (item) => `
            <li>
              <span>[${item.categoria}] ${item.nombre} <em>(5% OFF)</em></span>
              <strong>${formatoARS(item.precioFinal)}</strong>
            </li>
          `
                );

                const htmlIncluidos = incluidosLista.map(
                    ({ item, promoNombre }) => `
            <li class="resumen-item--incluido">
              <span>[${item.categoria}] ${item.nombre} <em>(incluido en ${promoNombre})</em></span>
              <strong>$0</strong>
            </li>
          `
                );

                elResumenItems.innerHTML = [...htmlElegidos, ...htmlIncluidos].join("");
            }
        }

        if (elEstadoPresupuesto) {
            if (total === 0) {
                elEstadoPresupuesto.textContent = "Todas las opciones tienen 5% de descuento aplicado.";
                elEstadoPresupuesto.className = "estado-presupuesto estado-presupuesto--ok";
            } else if (total <= estado.presupuesto) {
                elEstadoPresupuesto.textContent = `Entra en tu presupuesto con 5% OFF (te sobran ${formatoARS(estado.presupuesto - total)}).`;
                elEstadoPresupuesto.className = "estado-presupuesto estado-presupuesto--ok";
            } else {
                elEstadoPresupuesto.textContent = `Supera tu presupuesto por ${formatoARS(total - estado.presupuesto)} (con 5% OFF ya aplicado).`;
                elEstadoPresupuesto.className = "estado-presupuesto estado-presupuesto--alerta";
            }
        }
    }

    function actualizarUI() {
        const todosLosItems = obtenerTodosLosItems();
        const mapaIncluidos = obtenerIncluidosPorPromos(todosLosItems);
        const hayPromoElegida = tienePromoSeleccionada();

        const promosConPrecio = todosLosItems.filter((i) => i.categoria === "Promo");
        const decoConPrecio = todosLosItems.filter((i) => i.categoria === "Decoración");
        const extrasConPrecio = todosLosItems.filter((i) => i.categoria === "Extra");

        renderGrupo(promosConPrecio, elListaPromos, mapaIncluidos, hayPromoElegida);
        renderGrupo(decoConPrecio, elListaDecoracion, mapaIncluidos, hayPromoElegida);
        renderGrupo(extrasConPrecio, elListaExtras, mapaIncluidos, hayPromoElegida);
        actualizarResumen(todosLosItems, mapaIncluidos);
    }

    elRango.addEventListener("input", (e) => {
        estado.presupuesto = Math.max(PRESUPUESTO_MINIMO, Number(e.target.value) || PRESUPUESTO_MINIMO);
        actualizarUI();
    });

    elBtnWhatsapp.addEventListener("click", () => {
        const todosLosItems = obtenerTodosLosItems();
        const mapaIncluidos = obtenerIncluidosPorPromos(todosLosItems);
        const elegidos = obtenerSeleccionCobrada(todosLosItems, mapaIncluidos);
        const total = elegidos.reduce((acc, item) => acc + item.precioFinal, 0);
        const nombre = elNombre ? elNombre.value.trim() : "";
        const fecha = elFecha ? elFecha.value : "";

        const lineas = [
            "¡Hola Mega Eventos Olavarría! Quiero consultar por este armado (con 5% de descuento):",
            nombre ? `• Nombre: ${nombre}` : null,
            fecha ? `• Fecha tentativa: ${fecha}` : null,
            `• Presupuesto estimado: ${formatoARS(estado.presupuesto)}`,
            "",
            "Opciones seleccionadas (5% OFF):"
        ].filter(Boolean);

        if (elegidos.length === 0) {
            lineas.push("- Sin ítems seleccionados todavía");
        } else {
            elegidos.forEach((item) => {
                lineas.push(`- ${item.nombre} (${item.categoria}): ${formatoARS(item.precioFinal)} (antes ${formatoARS(item.precioOriginal)})`);
            });
        }

        if (mapaIncluidos.size > 0) {
            lineas.push("", "Ya incluidos en la promo elegida:");
            mapaIncluidos.forEach(({ item, promoNombre }) => {
                lineas.push(`- ${item.nombre} (${item.categoria}) — incluido en ${promoNombre}`);
            });
        }

        lineas.push(
            "",
            `Total armado (5% OFF incluido): ${formatoARS(total)}`,
            "Medios de pago: Efectivo, Transferencia o Tarjeta (+10% recargo)"
        );

        const url = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(lineas.join("\n"))}`;
        window.open(url, "_blank", "noopener,noreferrer");
    });

    actualizarUI();
});