// Definimos cuántas secciones simétricas tendrá el caleidoscopio.
// Entre más grande sea el número, más reflejos tendrá el dibujo.
let symmetry = 12;

// Calculamos el ángulo de rotación necesario entre cada sección.
let angle = 360 / symmetry;

// Esta variable controlará el color en el espacio HSB.
let hueValue = 0;

function setup() {
  // Creamos un lienzo de 720 píxeles de ancho por 400 de alto.
  createCanvas(720, 400);

  // Configuramos el modo de ángulo en grados para rotaciones.
  angleMode(DEGREES);

  // Usamos el modo de color HSB (Tono, Saturación, Brillo) para colores más expresivos.
  colorMode(HSB, 360, 100, 100);

  // Fondo negro para resaltar los colores brillantes.
  background(0);
}

function draw() {
  // Movemos el punto de origen (0,0) al centro del lienzo para facilitar la simetría.
  translate(width / 2, height / 2);

  // Solo dibujamos si el mouse está dentro del área del lienzo.
  if (mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height) {
    // Calculamos la posición actual y anterior del mouse, ajustadas al nuevo centro.
    let mx = mouseX - width / 2;
    let my = mouseY - height / 2;
    let pmx = pmouseX - width / 2;
    let pmy = pmouseY - height / 2;

    // Si se mantiene presionado el botón del mouse...
    if (mouseIsPressed) {
      // Repetimos el dibujo para cada sección del caleidoscopio.
      for (let i = 0; i < symmetry; i++) {
        // Rotamos el sistema de coordenadas para esta sección.
        rotate(angle);

        // Asignamos un trazo con un color dinámico basado en hueValue.
        stroke(hueValue, 100, 100); // Tono variable, saturación y brillo al máximo.
        strokeWeight(1); // Grosor del trazo.

        // Dibujamos una línea desde la posición anterior a la actual del cursor.
        line(mx, my, pmx, pmy);

        // Reflejamos la línea como si fuera un espejo vertical (efecto simétrico).
        push();           // Guardamos la rotación actual.
        scale(1, -1);     // Invertimos verticalmente.
        line(mx, my, pmx, pmy);
        pop();            // Restauramos la rotación para la siguiente sección.
      }
    }

    // Cambiamos ligeramente el tono para el próximo trazo, creando un ciclo de colores.
    hueValue = (hueValue + 1) % 360;
  }
}
