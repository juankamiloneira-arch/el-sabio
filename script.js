const preguntas = [
  { pregunta: "¿Cuál es el país más grande del mundo?", opciones: ["China", "Rusia", "Canadá", "Brasil"], correcta: 1 },
  { pregunta: "¿Cuántos continentes hay en la Tierra?", opciones: ["5", "6", "7", "8"], correcta: 2 },
  { pregunta: "¿Cuál es el océano más grande?", opciones: ["Atlántico", "Índico", "Ártico", "Pacífico"], correcta: 3 },
  { pregunta: "¿En qué año llegó el hombre a la Luna?", opciones: ["1965", "1969", "1972", "1959"], correcta: 1 },
  { pregunta: "¿Cuál es el idioma más hablado del mundo?", opciones: ["Español", "Inglés", "Mandarín", "Hindi"], correcta: 2 },
  { pregunta: "¿Cuántos huesos tiene el cuerpo humano adulto?", opciones: ["196", "206", "216", "186"], correcta: 1 },
  { pregunta: "¿Cuál es el planeta más cercano al Sol?", opciones: ["Venus", "Marte", "Mercurio", "Tierra"], correcta: 2 },
  { pregunta: "¿Quién pintó la Mona Lisa?", opciones: ["Miguel Ángel", "Rafael", "Leonardo da Vinci", "Botticelli"], correcta: 2 },
  { pregunta: "¿Cuál es la capital de Australia?", opciones: ["Sídney", "Melbourne", "Brisbane", "Canberra"], correcta: 3 },
  { pregunta: "¿Cuántos lados tiene un hexágono?", opciones: ["5", "7", "8", "6"], correcta: 3 },
  { pregunta: "¿En qué continente está Egipto?", opciones: ["Asia", "Europa", "África", "Medio Oriente"], correcta: 2 },
  { pregunta: "¿Cuál es el metal más abundante en la corteza terrestre?", opciones: ["Hierro", "Aluminio", "Cobre", "Oro"], correcta: 1 },
  { pregunta: "¿Cuántos jugadores tiene un equipo de fútbol?", opciones: ["10", "12", "9", "11"], correcta: 3 },
  { pregunta: "¿Cuál es el río más largo del mundo?", opciones: ["Amazonas", "Nilo", "Yangtsé", "Misisipi"], correcta: 1 },
  { pregunta: "¿Cuál es el elemento químico con símbolo O?", opciones: ["Oro", "Osmio", "Oxígeno", "Oganesón"], correcta: 2 },
];

let indice = 0;
let puntaje = 0;

function iniciarJuego() {
  indice = 0;
  puntaje = 0;
  mostrar('pantalla-juego');
  mostrarPregunta();
}

function mostrarPregunta() {
  const actual = preguntas[indice];

  document.getElementById('contador').textContent =
    'Pregunta ' + (indice + 1) + ' de ' + preguntas.length;

  document.getElementById('progreso').style.width =
    ((indice / preguntas.length) * 100) + '%';

  document.getElementById('pregunta').textContent = actual.pregunta;

  const contenedor = document.getElementById('opciones');
  contenedor.innerHTML = '';

  actual.opciones.forEach(function(opcion, i) {
    const btn = document.createElement('button');
    btn.textContent = opcion;
    btn.className = 'opcion';
    btn.onclick = function() { verificarRespuesta(i, actual.correcta); };
    contenedor.appendChild(btn);
  });
}

function verificarRespuesta(seleccionada, correcta) {
  const botones = document.querySelectorAll('.opcion');

  botones.forEach(function(btn, i) {
    btn.disabled = true;
    if (i === correcta) btn.classList.add('correcta');
    if (i === seleccionada && seleccionada !== correcta) btn.classList.add('incorrecta');
  });

  if (seleccionada === correcta) puntaje++;

  setTimeout(function() {
    indice++;
    if (indice < preguntas.length) {
      mostrarPregunta();
    } else {
      mostrarResultado();
    }
  }, 1000);
}

function mostrarResultado() {
  mostrar('pantalla-resultado');

  document.getElementById('progreso').style.width = '100%';

  const porcentaje = Math.round((puntaje / preguntas.length) * 100);

  let emoji, titulo;
  if (porcentaje >= 80) { emoji = '🏆'; titulo = '¡Excelente, eres un crack!'; }
  else if (porcentaje >= 50) { emoji = '👍'; titulo = '¡Bien hecho, sigue practicando!'; }
  else { emoji = '📚'; titulo = '¡Sigue estudiando, tú puedes!'; }

  document.getElementById('emoji-resultado').textContent = emoji;
  document.getElementById('titulo-resultado').textContent = titulo;
  document.getElementById('puntaje').textContent =
    'Respondiste ' + puntaje + ' de ' + preguntas.length + ' correctas (' + porcentaje + '%)';
}

function reiniciarJuego() {
  mostrar('pantalla-inicio');
}

function mostrar(id) {
  document.querySelectorAll('#pantalla-inicio, #pantalla-juego, #pantalla-resultado')
    .forEach(function(el) { el.classList.add('oculto'); });
  document.getElementById(id).classList.remove('oculto');
}function mezclar(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}function iniciarJuego() {
  indice = 0;
  puntaje = 0;
  mezclar(preguntas); // 👈 agrega esta línea
  mostrar('pantalla-juego');
  mostrarPregunta();
}// Genera estrellas animadas en el fondo
function generarEstrellas() {
  const contenedor = document.getElementById('estrellas');
  for (let i = 0; i < 40; i++) {
    const estrella = document.createElement('div');
    estrella.classList.add('estrella');
    estrella.style.top    = Math.random() * 100 + '%';
    estrella.style.left   = Math.random() * 100 + '%';
    estrella.style.animationDuration  = (1.5 + Math.random() * 3) + 's';
    estrella.style.animationDelay     = (Math.random() * 3) + 's';
    contenedor.appendChild(estrella);
  }
}

generarEstrellas();