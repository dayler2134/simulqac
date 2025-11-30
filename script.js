// --- SISTEMA ANTI-PIRATERÍA (CÓDIGO QUEMADO) ---

// LISTA DE CÓDIGOS NUEVOS (SIN USAR) - Aquí tienes tus 50 códigos:
const LICENCIAS_DISPONIBLES = [
    // 25 CÓDIGOS PARA SALUD
    "SALUD-1001", "SALUD-1002", "SALUD-1003", "SALUD-1004", "SALUD-1005",
    "SALUD-2006", "SALUD-2007", "SALUD-2008", "SALUD-2009", "SALUD-2010",
    "SALUD-3011", "SALUD-3012", "SALUD-3013", "SALUD-3014", "SALUD-3015",
    "SALUD-4016", "SALUD-4017", "SALUD-4018", "SALUD-4019", "SALUD-4020",
    "SALUD-5021", "SALUD-5022", "SALUD-5023", "SALUD-5024", "SALUD-5025",

    // 25 CÓDIGOS PARA SOCIALES
    "SOC-6001", "SOC-6002", "SOC-6003", "SOC-6004", "SOC-6005",
    "SOC-7006", "SOC-7007", "SOC-7008", "SOC-7009", "SOC-7010",
    "SOC-8011", "SOC-8012", "SOC-8013", "SOC-8014", "SOC-8015",
    "SOC-9016", "SOC-9017", "SOC-9018", "SOC-9019", "SOC-9020",
    "SOC-9021", "SOC-9022", "SOC-9023", "SOC-9024", "SOC-9025"
];

// LISTA DE "HUELLAS" VÁLIDAS (SECRETAS)
const TOKEN_SECRETO = "ACCESO-AUTORIZADO-2025-V1";

function validarLicencia() {
    const inputCode = document.getElementById('input-license').value.toUpperCase().trim();
    const errorMsg = document.getElementById('error-msg');

    // 1. Verificamos si el código está en la lista de ventas
    if(LICENCIAS_DISPONIBLES.includes(inputCode)) {
        // ¡CÓDIGO VÁLIDO!
        activarCelular();
    } else {
        // CÓDIGO INVÁLIDO O YA FUE USADO/BORRADO
        errorMsg.innerText = "Este código ya expiró o no existe.";
        errorMsg.style.display = 'block';
        if(navigator.vibrate) navigator.vibrate(200);
    }
}

function activarCelular() {
    // 1. Guardamos la "huella" en este celular específico
    localStorage.setItem('simu_acceso', TOKEN_SECRETO);
    
    // 2. Dejamos pasar
    entrarAlSistema();
    
    alert("✅ Código activado en este dispositivo.\n\nADVERTENCIA: Tu acceso queda guardado SOLO en este celular.");
}

function entrarAlSistema() {
    document.getElementById('screen-login').classList.remove('active');
    document.getElementById('screen-home').classList.add('active');
}

// --- VERIFICACIÓN AUTOMÁTICA AL ABRIR LA APP ---
if(localStorage.getItem('simu_acceso') === TOKEN_SECRETO) {
    // Si ya pagó antes, entra directo
    entrarAlSistema();
}

// BLOQUEO DE SEGURIDAD (ANTI-CLIC DERECHO E INSPECTOR)
document.addEventListener('contextmenu', event => event.preventDefault());
document.onkeydown = function(e) {
    if(e.keyCode == 123) return false;
    if(e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) return false;
    if(e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) return false;
    if(e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) return false;
    if(e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) return false;
}


// --- A PARTIR DE AQUÍ SIGUE TU CÓDIGO NORMAL ---
// --- CONFIGURACIÓN GLOBAL ---
let areaActual = localStorage.getItem('simu_area') || 'SALUD';

window.onload = function() {
    const selector = document.getElementById('selector-area');
    if(selector) {
        selector.value = areaActual;
    }
    history.replaceState({ screen: 'screen-home' }, "Home", "#home");
};

// --- BASE DE DATOS DE PREGUNTAS (CON EXPLICACIONES) ---
const dbPreguntas = [
    { 
        id: 1, materia: 'BIOLOGIA', area: 'SALUD', 
        texto: "El humor vítreo se encuentra entre:", 
        opciones: ["Cristalino-retina", "Cristalino-coroides", "Cristalino-córnea", "Cristalino-pupila"], 
        correcta: 0,
        explicacion: "El cuerpo vítreo es una sustancia gelatinosa transparente que llena el espacio comprendido entre la superficie posterior del cristalino y la retina." 
    },
    { 
        id: 2, materia: 'BIOLOGIA', area: 'SALUD', 
        texto: "Células animales ciliadas se desplazan por:", 
        opciones: ["Hidrotropismo", "Tropismo positivo", "Taxismo positivo", "Geotropismo negativo"], 
        correcta: 2,
        explicacion: "El desplazamiento hacia un estímulo en células animales se denomina taxismo (positivo si se acerca)."
    },
    { 
        id: 3, materia: 'MATEMATICAS', area: 'SALUD', 
        texto: "Hallar x: a^(x+1) · a^(x-2) = √a^4", 
        opciones: ["1/2", "3/2", "5/2", "1"], 
        correcta: 2,
        explicacion: "Sumando exponentes: (x+1)+(x-2) = 2x-1. La raíz es a^2. Igualando: 2x-1 = 2 -> 2x=3 -> x=3/2."
    },
    { 
        id: 4, materia: 'MATEMATICAS', area: 'SALUD', 
        texto: "Perímetro 80m, lado mayor +10m. ¿Lados?", 
        opciones: ["9 y 20", "15 y 20", "15 y 25", "9 y 25"], 
        correcta: 2,
        explicacion: "P=2(x+y)=80 -> x+y=40. Si y=x+10 -> x+(x+10)=40 -> 2x=30 -> x=15, y=25."
    },
    { 
        id: 6, materia: 'QUIMICA', area: 'SALUD', 
        texto: "El cloruro de potasio tiene enlace:", 
        opciones: ["Covalente", "Iónico", "Metálico", "Coordinado"], 
        correcta: 1,
        explicacion: "Es un enlace entre un metal (Potasio) y un no metal (Cloro), transfiriendo electrones."
    },
    { 
        id: 7, materia: 'FILOSOFIA', area: 'SOCIALES', 
        texto: "¿Padre de la filosofía moderna?", 
        opciones: ["Platón", "Descartes", "Aristóteles", "Kant"], 
        correcta: 1,
        explicacion: "René Descartes es considerado el padre de la filosofía moderna por su frase 'Pienso, luego existo'."
    },
    { 
        id: 8, materia: 'HISTORIA', area: 'SOCIALES', 
        texto: "¿Año independencia de Bolivia?", 
        opciones: ["1809", "1825", "1810", "1900"], 
        correcta: 1,
        explicacion: "Bolivia firmó su acta de independencia el 6 de agosto de 1825."
    },
    { 
        id: 5, materia: 'LENGUAJE', area: 'AMBAS', 
        texto: "Terminaciones ando - iendo son:", 
        opciones: ["infinitivo", "gerundio", "participio", "indicativo"], 
        correcta: 1,
        explicacion: "El gerundio es una forma no personal del verbo que indica una acción en desarrollo, terminando en -ando o -iendo."
    }
];

let respuestasUsuario = {}; 
let materiaActual = 'BIOLOGIA';
let tiempoRestante = 60 * 60; 
let timerInterval;

// --- CONTROL DE ÁREA ---
function cambiarAreaGlobal(nuevaArea) {
    areaActual = nuevaArea;
    localStorage.setItem('simu_area', areaActual);
}

// --- NAVEGACIÓN INTELIGENTE ---
function showScreen(screenId, agregarHistorial = true) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const pantalla = document.getElementById(screenId);
    if (pantalla) pantalla.classList.add('active');

    if (agregarHistorial && screenId !== 'screen-home') {
        history.pushState({ screen: screenId }, null, "#" + screenId);
    }
}

window.onpopstate = function(event) {
    if (event.state && event.state.screen) {
        showScreen(event.state.screen, false);
    } else {
        showScreen('screen-home', false);
    }
};

function irAlMenu() {
    if(document.getElementById('screen-home').classList.contains('active')) return;
    window.history.back();
}

// --- LÓGICA DEL SIMULACRO ---
function iniciarSimulador() {
    try {
        tiempoRestante = 60 * 60; 
        if (timerInterval) clearInterval(timerInterval);
        timerInterval = null;
        respuestasUsuario = {};

        // LIMPIAMOS LA NOTIFICACIÓN AL INICIAR UN NUEVO EXAMEN
        const noti = document.getElementById('notificacion-solucion');
        if(noti) noti.style.display = 'none';

        if (areaActual === 'SALUD') {
            materiaActual = 'BIOLOGIA';
        } else {
            materiaActual = 'FILOSOFIA';
        }

        showScreen('screen-exam'); 
        renderTabs();
        filtrarPreguntas(materiaActual);
        iniciarTimer();
    } catch (error) {
        console.error("Error inicio:", error);
    }
}

function iniciarTimer() {
    actualizarRelojVisual();
    timerInterval = setInterval(() => {
        tiempoRestante--;
        actualizarRelojVisual();
        if (tiempoRestante <= 0) terminarExamen();
    }, 1000);
}

function actualizarRelojVisual() {
    const min = Math.floor(tiempoRestante / 60).toString().padStart(2, '0');
    const sec = (tiempoRestante % 60).toString().padStart(2, '0');
    const timerElement = document.getElementById('timer');
    if (timerElement) timerElement.innerText = `${min}:${sec}`;
}

function renderTabs() {
    let materias = [];
    if (areaActual === 'SALUD') {
        materias = ['BIOLOGIA', 'LENGUAJE', 'MATEMATICAS', 'QUIMICA'];
    } else {
        materias = ['FILOSOFIA', 'LENGUAJE', 'HISTORIA'];
    }

    const container = document.getElementById('tabs-container');
    if(!container) return;
    container.innerHTML = '';
    
    materias.forEach(mat => {
        const tab = document.createElement('div');
        tab.className = `tab ${mat === materiaActual ? 'active' : ''}`;
        let label = mat;
        if(window.innerWidth < 360 && mat === "MATEMATICAS") label = "MATEMAT";
        tab.innerText = label;
        tab.onclick = () => filtrarPreguntas(mat);
        container.appendChild(tab);
    });
}

function filtrarPreguntas(materia) {
    materiaActual = materia;
    renderTabs(); 
    const area = document.getElementById('question-area');
    if(!area) return;
    area.innerHTML = ''; 

    const preguntasFiltradas = dbPreguntas.filter(p => p.materia === materia);

    if(preguntasFiltradas.length === 0) {
        area.innerHTML = '<p style="text-align:center; color:#777; margin-top:20px;">No hay preguntas.</p>';
        return;
    }

    preguntasFiltradas.forEach((preg, index) => {
        const card = document.createElement('div');
        card.className = 'question-card';
        let opcionesHTML = '';
        preg.opciones.forEach((op, opIndex) => {
            const isSelected = respuestasUsuario[preg.id] === opIndex;
            opcionesHTML += `
                <li class="option-item ${isSelected ? 'selected' : ''}" 
                    onclick="seleccionarOpcion(${preg.id}, ${opIndex})">
                    <span>${String.fromCharCode(97 + opIndex)})</span> 
                    ${op}
                </li>
            `;
        });
        card.innerHTML = `<div style="font-weight:500; margin-bottom:10px;"><span class="q-number">${index + 1}</span>${preg.texto}</div><ul class="options-list">${opcionesHTML}</ul>`;
        area.appendChild(card);
    });
}

function seleccionarOpcion(idPregunta, indiceOpcion) {
    respuestasUsuario[idPregunta] = indiceOpcion;
    filtrarPreguntas(materiaActual); 
}

function terminarExamen() {
    if (timerInterval) clearInterval(timerInterval);
    showScreen('screen-results', false); 
    
    let materias = [];
    if (areaActual === 'SALUD') {
        materias = ['BIOLOGIA', 'LENGUAJE', 'MATEMATICAS', 'QUIMICA'];
    } else {
        materias = ['FILOSOFIA', 'LENGUAJE', 'HISTORIA'];
    }

    document.getElementById('area-result-label').innerText = "Examen de Área: " + areaActual;

    let totalCorrectas = 0;
    const resultsDiv = document.getElementById('results-details');
    resultsDiv.innerHTML = '';

    materias.forEach(mat => {
        const pregsMateria = dbPreguntas.filter(p => p.materia === mat);
        let correctasMateria = 0;
        pregsMateria.forEach(p => {
            if (respuestasUsuario[p.id] === p.correcta) {
                correctasMateria++;
                totalCorrectas++;
            }
        });
        let colorBorder = correctasMateria > 0 ? '#4caf50' : '#1976d2'; 
        let totalMat = pregsMateria.length;

        resultsDiv.innerHTML += `
            <div class="score-card" style="border-left-color: ${colorBorder}">
                <h3 style="margin:0; color:#555;">${mat}</h3>
                <span style="font-size:1.2rem; font-weight:bold;">${correctasMateria} correctas</span> 
                <span style="color:#777;">de ${totalMat} preguntas</span>
            </div>
        `;
    });

    const totalPreguntasArea = dbPreguntas.filter(p => p.area === areaActual || p.area === 'AMBAS').length;
    const notaFinal = totalPreguntasArea > 0 ? ((totalCorrectas / totalPreguntasArea) * 100).toFixed(2) : 0;
    document.getElementById('final-score').innerText = `NOTA FINAL: ${notaFinal}/100`;

    guardarResultadoHistorial(notaFinal, areaActual);

    // ACTIVAMOS LA NOTIFICACIÓN ROJA (!)
    const noti = document.getElementById('notificacion-solucion');
    if(noti) {
        noti.style.display = 'flex'; 
    }
}

// --- PROGRESO ---
function guardarResultadoHistorial(nota, area) {
    try {
        let historial = JSON.parse(localStorage.getItem('simu_historial')) || [];
        const nuevo = {
            fecha: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
            nota: parseFloat(nota),
            area: area
        };
        historial.unshift(nuevo); 
        localStorage.setItem('simu_historial', JSON.stringify(historial));
    } catch (e) {
        localStorage.removeItem('simu_historial'); 
    }
}

function verProgreso() {
    showScreen('screen-progress');
    document.getElementById('label-promedio-area').innerText = areaActual; 

    let historial = [];
    try {
        historial = JSON.parse(localStorage.getItem('simu_historial')) || [];
    } catch (e) { historial = []; }

    const historialFiltrado = historial.filter(item => item.area === areaActual);

    const contenedor = document.getElementById('lista-historial');
    const divPromedio = document.getElementById('promedio-general');
    contenedor.innerHTML = '';

    if (historialFiltrado.length === 0) {
        contenedor.innerHTML = '<p style="text-align:center; color:#888; margin-top:20px;">No hay exámenes de ' + areaActual + '.</p>';
        divPromedio.innerText = '0';
        return;
    }

    let sumaNotas = 0;
    const mostrar = historialFiltrado.slice(0, 7);

    mostrar.forEach(item => {
        sumaNotas += item.nota;
        let colorHex = '#f44336'; 
        if (item.nota >= 51) colorHex = '#ff9800'; 
        if (item.nota >= 80) colorHex = '#4caf50'; 

        const div = document.createElement('div');
        div.className = 'historial-item';
        div.innerHTML = `<div><span class="fecha-historial">${item.fecha}</span><span style="font-weight:bold;">Simulacro ${item.area}</span></div><div class="nota-historial" style="color:${colorHex}">${item.nota} pts</div>`;
        contenedor.appendChild(div);
    });

    const promedio = (sumaNotas / mostrar.length).toFixed(1);
    divPromedio.innerText = promedio;
}

// --- FUNCIÓN SOLUCIONARIO AUTOMÁTICO ---
function irA_Apuntes() {
    showScreen('screen-apuntes');
    
    const noti = document.getElementById('notificacion-solucion');
    if(noti) {
        noti.style.display = 'none';
    }

    const container = document.getElementById('contenedor-solucionario');
    container.innerHTML = ''; 

    const preguntasDelArea = dbPreguntas.filter(p => p.area === areaActual || p.area === 'AMBAS');

    if(preguntasDelArea.length === 0) {
        container.innerHTML = "<p style='margin-top:20px; color:#666;'>No hay preguntas disponibles para esta área.</p>";
        return;
    }

    preguntasDelArea.forEach((preg, index) => {
        const textoRespuestaCorrecta = preg.opciones[preg.correcta];
        
        const card = document.createElement('div');
        card.className = 'aviso-card'; 
        card.style.marginBottom = '15px';
        
        card.innerHTML = `
            <div style="border-bottom: 1px solid #eee; padding-bottom:10px; margin-bottom:10px;">
                <span style="background:#3b5998; color:white; padding: 2px 8px; border-radius:4px; font-size:0.8rem; font-weight:bold;">${preg.materia}</span>
                <h4 style="margin: 10px 0 5px 0; color:#333;">${index + 1}. ${preg.texto}</h4>
            </div>
            
            <div style="background: #e8f5e9; padding: 10px; border-radius: 8px; border-left: 4px solid #4caf50; margin-bottom: 10px;">
                <strong style="color: #2e7d32;">Respuesta Correcta:</strong><br>
                ${textoRespuestaCorrecta}
            </div>

            <div style="font-size: 0.9rem; color: #555;">
                <strong>Explicación:</strong> ${preg.explicacion || "Sin explicación detallada."}
            </div>
        `;
        
        container.appendChild(card);
    });
}

function irA_Avisos() {
    showScreen('screen-avisos');
}

function abrirPDF(nombreArchivo) {
    alert("Próximamente: " + nombreArchivo);
}
