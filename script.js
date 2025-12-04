let chatActualId = null; 


const datosContactos = {
    1: { 
        historial: [
            { autor: 'otro', texto: 'Hola. Soy Sandra, tu psicóloga.' },
            { autor: 'otro', texto: 'Este es un espacio seguro. ¿Cómo te has sentido esta semana?' }
        ],
        respuestas: [
            "Entiendo perfectamente. ¿Y qué emoción te genera eso?",
            "Es completamente normal sentirse así en esa situación.",
            "¿Crees que eso tiene relación con lo que hablamos la última vez?",
            "Tómate tu tiempo, estoy aquí para escucharte.",
            "¿Qué crees que podrías hacer diferente la próxima vez?",
            "Validar tus emociones es el primer paso para sanar.",
            "Me parece un avance importante que te hayas dado cuenta de eso."
        ]
    },
    2: { 
        historial: [
            { autor: 'otro', texto: 'Buenas tardes. Soy la Dra. María.' },
            { autor: 'otro', texto: '¿Cómo ha ido el sueño y el apetito estos días?' }
        ],
        respuestas: [
            "¿Has notado algún cambio en tus niveles de energía?",
            "Es importante que no suspendas la medicación sin avisarme.",
            "¿Dirías que la ansiedad ha disminuido o aumentado?",
            "Vamos a ajustar un poco la pauta si te sientes así.",
            "El insomnio puede ser un efecto secundario temporal.",
            "Cuéntame más sobre esos síntomas físicos.",
            "Lo más importante es estabilizar tu estado de ánimo primero."
        ]
    },
    3: { 
        historial: [
            { autor: 'otro', texto: '¡Hola! Soy Santi.' },
            { autor: 'otro', texto: '¿Listo para organizar un poco el caos?' }
        ],
        respuestas: [
            "Vamos a dividir ese problema grande en pasos pequeños.",
            "¿Cuál es tu objetivo principal para esta semana?",
            "A veces hay que soltar el control para avanzar.",
            "Hagamos un plan de acción realista.",
            "No te preocupes por el futuro, céntrate en lo que puedes hacer hoy.",
            "Esa es una buena estrategia.",
            "¿Qué te impide tomar esa decisión ahora mismo?"
        ]
    },
    4: { 
        historial: [
            { autor: 'otro', texto: 'Hola, soy Ethan.' },
            { autor: 'otro', texto: 'Respiremos profundo antes de empezar. ¿Qué te trae por aquí hoy?' }
        ],
        respuestas: [
            "Deja que esa sensación esté ahí, no la rechaces.",
            "¿En qué parte del cuerpo sientes esa angustia?",
            "A veces el trauma habla cuando no tenemos palabras.",
            "No hay prisa, vamos a tu ritmo.",
            "Ese niño interior necesita ser escuchado.",
            "Gracias por compartir algo tan vulnerable conmigo.",
            "La sanación no es lineal, ten paciencia contigo mismo."
        ]
    },
    5: { 
        historial: [
            { autor: 'otro', texto: 'Hola. Soy Raúl, especialista en farmacología.' },
            { autor: 'otro', texto: '¿Has notado algún efecto adverso con la nueva dosis?' }
        ],
        respuestas: [
            "Ese medicamento tarda unas 3 semanas en hacer efecto completo.",
            "¿A qué hora exacta estás tomando la pastilla?",
            "Evita mezclarlo con alcohol, ya que reduce la eficacia.",
            "La sequedad de boca es un efecto anticolinérgico común.",
            "Podemos probar a cambiar la molécula si te sienta mal.",
            "Es una interacción química esperada, no te asustes.",
            "Vamos a revisar la posología en la próxima cita."
        ]
    },
    6: { 
        historial: [
            { autor: 'otro', texto: '¡Hola! Soy Alejandro.' },
            { autor: 'otro', texto: 'Recuerda que tu intestino es tu segundo cerebro. ¿Qué tal has comido hoy?' }
        ],
        respuestas: [
            "Intenta aumentar el consumo de Omega-3 para ayudar al cerebro.",
            "El exceso de azúcar puede estar causándote esos picos de ansiedad.",
            "¿Estás bebiendo suficiente agua? La deshidratación afecta el ánimo.",
            "No se trata de hacer dieta, sino de nutrir tu cuerpo.",
            "¿Cómo te sientes después de comer eso?",
            "El eje intestino-cerebro es clave para tu recuperación.",
            "Prueba a incluir más fermentados en tu desayuno."
        ]
    }
};

 

function mostrarChat(id) {
    chatActualId = id;
    
   
    document.querySelector('.mensaje-bienvenida').style.opacity = '0';
    document.getElementById('inputArea').style.display = 'flex';

    const chatBox = document.getElementById('conversacion');
    chatBox.classList.remove('mostrar');

    setTimeout(() => {
        chatBox.innerHTML = ''; 
        
       
        const mensajes = datosContactos[id].historial;
        mensajes.forEach(msg => crearBurbuja(msg.texto, msg.autor));

        chatBox.classList.add('mostrar');
        hacerScrollAbajo();
    }, 300);
}

function crearBurbuja(texto, autor) {
    const chatBox = document.getElementById('conversacion');
    const burbuja = document.createElement('div');
    burbuja.classList.add('burbuja-mensaje');
    
    if (autor === 'yo') {
        burbuja.classList.add('propio');
    }
    
    burbuja.innerText = texto;
    chatBox.appendChild(burbuja);
    hacerScrollAbajo();
}

function enviarMensajeUsuario() {
    const input = document.getElementById('mensajeInput');
    const texto = input.value.trim();

    if (texto === "") return;

   
    crearBurbuja(texto, 'yo');
    input.value = ''; 
    input.focus(); 

    
    simularRespuesta();
}

function simularRespuesta() {
    
    const tiempoEspera = Math.random() * 1000 + 1000;

    setTimeout(() => {
        if (chatActualId && datosContactos[chatActualId]) {
            
            const respuestasPosibles = datosContactos[chatActualId].respuestas;
            
           
            const respuestaRandom = respuestasPosibles[Math.floor(Math.random() * respuestasPosibles.length)];
            
            crearBurbuja(respuestaRandom, 'otro');
        }
    }, tiempoEspera);
}

function hacerScrollAbajo() {
    const chatBox = document.getElementById('conversacion');
    chatBox.scrollTop = chatBox.scrollHeight;
}


document.getElementById('mensajeInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        enviarMensajeUsuario();
    }
});



function filtrarContactos() {
    
    const input = document.getElementById('buscador-global');
    const filtro = input.value.toLowerCase();

    
    const contactos = document.getElementsByClassName('contacto-item');

    
    for (let i = 0; i < contactos.length; i++) {
        const nombreContacto = contactos[i].textContent || contactos[i].innerText;

        
        if (nombreContacto.toLowerCase().indexOf(filtro) > -1) {
            contactos[i].style.display = ""; 
        } else {
            contactos[i].style.display = "none"; 
        }
    }
}

// Función para abrir/cerrar
function toggleMenu() {
    const menu = document.getElementById('miDropdown');
    menu.classList.toggle('activo');
}

// CERRAR EL MENÚ SI HACES CLIC FUERA
document.addEventListener('click', function(event) {
    const menu = document.getElementById('miDropdown');
    const boton = document.querySelector('.menu-btn');

    // Si el clic NO fue en el menú Y NO fue en el botón...
    if (!menu.contains(event.target) && !boton.contains(event.target)) {
        menu.classList.remove('activo'); // ...entonces cierra el menú
    }
});

function toggleMenu() {
    const sidebar = document.getElementById('miSidebar');
    const overlay = document.getElementById('miOverlay');
    
    // Activa o desactiva la clase 'activo'
    sidebar.classList.toggle('activo');
    overlay.classList.toggle('activo');
}

// --- GESTIÓN DE MODALES (VENTANAS EMERGENTES) ---

function abrirModal(idModal) {
    // 1. Primero cerramos el menú lateral si está abierto
    const sidebar = document.getElementById('miSidebar');
    const overlayMenu = document.getElementById('miOverlay');
    sidebar.classList.remove('activo');
    overlayMenu.classList.remove('activo');

    // 2. Mostramos la ventana modal deseada
    const modal = document.getElementById(idModal);
    modal.classList.add('activo');
}

function cerrarModales() {
    // Busca todas las ventanas activas y las cierra
    const modales = document.querySelectorAll('.modal-overlay');
    modales.forEach(m => m.classList.remove('activo'));
}

// CERRAR SI HACES CLIC FUERA DE LA CAJA (EN LO OSCURO)
window.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-overlay')) {
        cerrarModales();
    }
});