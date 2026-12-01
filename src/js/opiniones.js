const opiniones = [
    {
        autor: "Daniela Perfetto",
        img: "img/opiniones-icon/DanielaPerfetto.webp",
        estrellas: 5,
        comentario: "Super recomendable! Todo impecable, y las chicas que trabajan ahí son unas genios! Les hacen muchos juegos a los chicos, la atención de las mesas y el respeto en todo momento.. lo vuelvo a alquilar sin dudarlo"
    },
    {
        autor: "Nicolás Canelli",
        img: "img/opiniones-icon/default.webp",
        estrellas: 5,
        comentario: "Muy buen lugar para festejar un cumpleaños de niños..."
    },
    {
        autor: "Silvana Pilotta",
        img: "img/opiniones-icon/SilvanaPilotta.webp",
        estrellas: 5,
        comentario: "Excelente!! El lugar está hermoso, mucha variedad de juegos, impecable. La atención de las chicas es algo que nunca ví ! Desde ayudarnos con la decoración, recibirnos super amables, cuidado de los niños, juegos, un lujo. Recomiendo!!!"
    },
    {
        autor: "Ornela Valderrey",
        img: "img/opiniones-icon/OrnelaValderrey.webp",
        estrellas: 5,
        comentario: "Excelente atención. Cuidan a los nenes y atienden las mesas sin descuidar nada. Hacen pausas para que los peques dejen de jugar y coman. Las chicas que atienden son un amor ❤️"
    },
    {
        autor: "Vito Rodriguez Gachen",
        img: "img/opiniones-icon/VitoRodriguezGachen.webp",
        estrellas: 5,
        comentario: "Hicimos el cumpleaños nro 3 de mi nene! No solo es excelente y seguro el lugar sino que la atención es mil de 10. Ni un drama para nada. Los nenes re cuidados."
    },
    {
        autor: "Yamiyaya Forneris Abarrios",
        img: "img/opiniones-icon/YamiyayaFornerisAbarrios.webp",
        estrellas: 5,
        comentario: "Muy lindo lugar para festejar un cumpleaños."
    },
    {
        autor: "Yesica Ciancio",
        img: "img/opiniones-icon/default.webp",
        estrellas: 5,
        comentario: "Excelente lugar para los nenes lo pasamos genial."
    },
    {
        autor: "Ruben Dario Bax",
        img: "img/opiniones-icon/RubenDarioBax.webp",
        estrellas: 5,
        comentario: "Excelente atención, hermoso lugar para toda la familia."
    },
    {
        autor: "Gabriela Gil",
        img: "img/opiniones-icon/GabrielaGil.webp",
        estrellas: 5,
        comentario: "Muy lindo todo. Excelente atención."
    },
    {
        autor: "Mabel Liliana Machado",
        img: "img/opiniones-icon/MabelLilianaMachado.webp",
        estrellas: 5,
        comentario: "Muy bien atendidos, hermoso los peloteros para los niños."
    },
    {
        autor: "Tiziano Schwindt",
        img: "img/opiniones-icon/TizianoSchwindt.webp",
        estrellas: 5,
        comentario: "Excelente lugar, su pagina web es hermosa."
    }, {
        autor: "Yazmin Schwindt",
        img: "img/opiniones-icon/default.webp",
        estrellas: 5,
        comentario: "La atención de las chicas un 10, muy atentas☺️."
    },
    {
        autor: "Melina Pistasoli",
        img: "img/opiniones-icon/MelinaPistasoli.webp",
        estrellas: 5,
        comentario: "Excelente atención. Un lugar hermoso la verdad que súper recomendable las chicas unas genias..."
    }, {
        autor: "Camila Cordido",
        img: "img/opiniones-icon/CamilaCordido.webp",
        estrellas: 5,
        comentario: "Hermosa la atención y el lugar!!"
    }, {
        autor: "Maria Garcia",
        img: "img/opiniones-icon/MariaGarcia.webp",
        estrellas: 5,
        comentario: "Me encantó la atención, muy hermoso el lugar.. muy recomendable ☺️"
    }, {
        autor: "Eze A",
        img: "img/opiniones-icon/EzeA.webp",
        estrellas: 5,
        comentario: "Super recomendable. Precio y Calidad siempre al alcance de la gente."
    }
];
const CANTIDAD = 3;

function obtener(lista, cantidad = CANTIDAD) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia.slice(0, cantidad);
}

function crearTarjetaOpinion(item) {
    const estrellas = "★".repeat(item.estrellas);
    return `
    <article class="opinion-card">
      <header class="opinion-cabecera">
        <img
          src="${item.img}"
          alt="Foto de ${item.autor}"
          class="opinion-avatar"
          width="48"
          height="48"
          loading="lazy"
          onerror="this.onerror=null;this.src='/img/opiniones-icon/default.webp';"
        >
        <div>
          <h3 class="opinion-autor">${item.autor}</h3>
          <div class="opinion-estrellas" aria-label="${item.estrellas} de 5 estrellas">${estrellas}</div>
        </div>
      </header>
      <p class="opinion-texto">“${item.comentario}”</p>
    </article>
  `;
}

function renderizarOpiniones() {
    const contenedor = document.getElementById("opiniones-grid");
    if (!contenedor) return;

    const elegidas = obtener(opiniones, CANTIDAD);
    contenedor.innerHTML = elegidas.map(crearTarjetaOpinion).join("");
}

document.addEventListener("DOMContentLoaded", renderizarOpiniones);