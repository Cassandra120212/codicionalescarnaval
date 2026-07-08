const operators = ["+", "-", "/", "%", ">", "<", "==", "!=", ">=", "<=", "&&", "||", "!"];

const levels = [
  {
    title: "Suma de boletos",
    category: "Suma +",
    mascot: "🎟️",
    instruction: "Elige el operador que suma 8 y 4.",
    before: "8",
    after: "4",
    goal: "12",
    answer: "+",
    hint: "Para sumar usamos +."
  },
  {
    title: "Resta de globos",
    category: "Resta -",
    mascot: "🎈",
    instruction: "Elige el operador que resta 15 menos 6.",
    before: "15",
    after: "6",
    goal: "9",
    answer: "-",
    hint: "Para quitar una cantidad usamos -."
  },
  {
    title: "Dividir palomitas",
    category: "División /",
    mascot: "🍿",
    instruction: "Elige el operador que divide 20 entre 5.",
    before: "20",
    after: "5",
    goal: "4",
    answer: "/",
    hint: "Para dividir usamos /."
  },
  {
    title: "Residuo del carrusel",
    category: "Módulo %",
    mascot: "🎠",
    instruction: "Elige el operador que obtiene el residuo de 10 entre 3.",
    before: "10",
    after: "3",
    goal: "1",
    answer: "%",
    hint: "El módulo % da el residuo de una división."
  },
  {
    title: "Mayor puntaje",
    category: "Mayor >",
    mascot: "🏆",
    instruction: "Elige el operador para decir que 18 es mayor que 12.",
    before: "18",
    after: "12",
    goal: "true",
    answer: ">",
    hint: "La punta abre hacia el número mayor."
  },
  {
    title: "Menor estatura",
    category: "Menor <",
    mascot: "🧸",
    instruction: "Elige el operador para decir que 5 es menor que 9.",
    before: "5",
    after: "9",
    goal: "true",
    answer: "<",
    hint: "El signo < significa “menor que”."
  },
  {
    title: "Tickets iguales",
    category: "Igual ==",
    mascot: "🟰",
    instruction: "Elige el operador para comparar si 7 es igual a 7.",
    before: "7",
    after: "7",
    goal: "true",
    answer: "==",
    hint: "Para comparar igualdad usamos ==, no un solo =."
  },
  {
    title: "Premios diferentes",
    category: "No igual !=",
    mascot: "🎁",
    instruction: "Elige el operador para decir que 6 no es igual a 3.",
    before: "6",
    after: "3",
    goal: "true",
    answer: "!=",
    hint: "No igual se escribe !=."
  },
  {
    title: "Edad mínima",
    category: "Mayor igual >=",
    mascot: "🎢",
    instruction: "Elige el operador para decir que 12 cumple con mínimo 12.",
    before: "12",
    after: "12",
    goal: "true",
    answer: ">=",
    hint: "Si también cuenta el mismo número, usamos >=."
  },
  {
    title: "Límite de dulces",
    category: "Menor igual <=",
    mascot: "🍭",
    instruction: "Elige el operador para decir que 10 está dentro del límite de 12.",
    before: "10",
    after: "12",
    goal: "true",
    answer: "<=",
    hint: "Menor o igual se escribe <=."
  },
  {
    title: "AND: dos requisitos",
    category: "AND &&",
    mascot: "✅",
    instruction: "Debe tener boleto Y pulsera. Elige AND.",
    before: "true",
    after: "true",
    goal: "true",
    answer: "&&",
    hint: "AND significa que ambas condiciones deben ser true. En JS se escribe &&."
  },
  {
    title: "AND con un falso",
    category: "AND &&",
    mascot: "🚫",
    instruction: "Si una condición es false, AND da false.",
    before: "true",
    after: "false",
    goal: "false",
    answer: "&&",
    hint: "Con &&, si una parte falla, todo falla."
  },
  {
    title: "OR: una opción basta",
    category: "OR ||",
    mascot: "🎫",
    instruction: "Puede pasar si tiene pase O invitación. Elige OR.",
    before: "false",
    after: "true",
    goal: "true",
    answer: "||",
    hint: "OR significa que basta con que una condición sea true. En JS se escribe ||."
  },
  {
    title: "OR con dos falsos",
    category: "OR ||",
    mascot: "🔒",
    instruction: "Si ambas condiciones son false, OR da false.",
    before: "false",
    after: "false",
    goal: "false",
    answer: "||",
    hint: "Con ||, si ninguna condición se cumple, el resultado es false."
  },
  {
    title: "NOT: invertir falso",
    category: "NOT !",
    mascot: "🔄",
    instruction: "Elige el operador que invierte false y lo convierte en true.",
    before: "",
    after: "false",
    goal: "true",
    answer: "!",
    hint: "NOT se escribe ! y cambia true por false o false por true."
  },
  {
    title: "NOT: invertir verdadero",
    category: "NOT !",
    mascot: "🪄",
    instruction: "Elige el operador que invierte true y lo convierte en false.",
    before: "",
    after: "true",
    goal: "false",
    answer: "!",
    hint: "El operador ! invierte el valor booleano."
  },
  {
    title: "Residuo exacto",
    category: "Módulo %",
    mascot: "🧮",
    instruction: "Elige el operador que hace que 12 entre 4 dé residuo 0.",
    before: "12",
    after: "4",
    goal: "0",
    answer: "%",
    hint: "Si una división es exacta, el residuo con % es 0."
  },
  {
    title: "Comparación diferente",
    category: "No igual !=",
    mascot: "👀",
    instruction: "Elige el operador para comprobar que 9 y 10 son distintos.",
    before: "9",
    after: "10",
    goal: "true",
    answer: "!=",
    hint: "Distinto o diferente se escribe !=."
  },
  {
    title: "Mitad del premio",
    category: "División /",
    mascot: "🍰",
    instruction: "Elige el operador para que 50 y 2 den 25.",
    before: "50",
    after: "2",
    goal: "25",
    answer: "/",
    hint: "Para encontrar la mitad puedes dividir entre 2."
  },
  {
    title: "Reto final",
    category: "Mayor igual >=",
    mascot: "🎇",
    instruction: "Elige el operador para decir que 100 alcanza el puntaje mínimo de 100.",
    before: "100",
    after: "100",
    goal: "true",
    answer: ">=",
    hint: "El mínimo también cuenta, entonces usa >=."
  }
];

let current = 0;
let selected = "";
let completed = new Set();
let tickets = 0;

const ticketsBox = document.getElementById("tickets");
const roundMap = document.getElementById("roundMap");
const roundBox = document.getElementById("round");
const totalBox = document.getElementById("total");
const titleBox = document.getElementById("title");
const mascotBox = document.getElementById("mascot");
const categoryBox = document.getElementById("category");
const instructionBox = document.getElementById("instruction");
const beforeBox = document.getElementById("before");
const afterBox = document.getElementById("after");
const goalBox = document.getElementById("goal");
const blank = document.getElementById("blank");
const operatorButtons = document.getElementById("operatorButtons");
const feedback = document.getElementById("feedback");
const scene = document.getElementById("scene");
const progressBar = document.getElementById("progressBar");
const checkBtn = document.getElementById("checkBtn");
const nextBtn = document.getElementById("nextBtn");
const hintBtn = document.getElementById("hintBtn");
const resetBtn = document.getElementById("resetBtn");
const confetti = document.getElementById("confetti");

totalBox.textContent = levels.length;

function buildOperatorButtons(){
  operatorButtons.innerHTML = "";

  for(let i = 0; i < operators.length; i++){
    const op = operators[i];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "op-btn";
    btn.textContent = op;

    btn.addEventListener("click", () => {
      selected = op;
      blank.textContent = op;
      markSelected();
    });

    operatorButtons.appendChild(btn);
  }
}

function markSelected(){
  const buttons = document.querySelectorAll(".op-btn");

  for(let i = 0; i < buttons.length; i++){
    if(buttons[i].textContent === selected){
      buttons[i].classList.add("selected");
    }else{
      buttons[i].classList.remove("selected");
    }
  }
}

function buildMap(){
  roundMap.innerHTML = "";

  for(let i = 0; i < levels.length; i++){
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "round-dot";
    btn.textContent = completed.has(i) ? "✓" : i + 1;

    if(i === current){
      btn.classList.add("active");
    }

    if(completed.has(i)){
      btn.classList.add("done");
    }

    btn.addEventListener("click", () => {
      current = i;
      loadLevel();
    });

    roundMap.appendChild(btn);
  }
}

function loadLevel(){
  const level = levels[current];

  selected = "";
  roundBox.textContent = current + 1;
  titleBox.textContent = level.title;
  mascotBox.textContent = level.mascot;
  categoryBox.textContent = level.category;
  instructionBox.textContent = level.instruction;
  beforeBox.textContent = level.before;
  afterBox.textContent = level.after;
  goalBox.textContent = level.goal;
  blank.textContent = "?";
  feedback.className = "feedback";
  feedback.textContent = "Selecciona un operador y dale a comprobar.";
  scene.className = "carnival-scene";
  checkBtn.classList.remove("hidden");
  nextBtn.classList.add("hidden");
  nextBtn.textContent = current === levels.length - 1 ? "Terminar" : "Siguiente";

  progressBar.style.width = (current / levels.length * 100) + "%";

  buildMap();
  markSelected();
}

function check(){
  const level = levels[current];

  if(selected === ""){
    showBad("Primero selecciona un operador.");
    return;
  }

  if(selected === level.answer){
    showGood();
  }else{
    showBad("Ese operador no da el resultado que buscamos.");
  }
}

function showGood(){
  const level = levels[current];

  feedback.className = "feedback ok";
  feedback.textContent = "✅ ¡Correcto! " + explain(level.answer);
  scene.className = "carnival-scene success";
  progressBar.style.width = ((current + 1) / levels.length * 100) + "%";

  if(!completed.has(current)){
    completed.add(current);
    tickets++;
    ticketsBox.textContent = tickets;
  }

  buildMap();
  checkBtn.classList.add("hidden");
  nextBtn.classList.remove("hidden");
  launchConfetti();
}

function showBad(message){
  feedback.className = "feedback bad";
  feedback.textContent = "❌ " + message;
  scene.className = "carnival-scene error";

  setTimeout(() => {
    scene.className = "carnival-scene";
  }, 550);
}

function showHint(){
  const level = levels[current];
  feedback.className = "feedback hint";
  feedback.textContent = "💡 " + level.hint;
}

function explain(op){
  if(op === "+") return "+ sirve para sumar.";
  if(op === "-") return "- sirve para restar.";
  if(op === "/") return "/ sirve para dividir.";
  if(op === "%") return "% da el residuo de una división.";
  if(op === ">") return "> significa mayor que.";
  if(op === "<") return "< significa menor que.";
  if(op === "==") return "== compara si dos valores son iguales.";
  if(op === "!=") return "!= compara si dos valores son diferentes.";
  if(op === ">=") return ">= significa mayor o igual.";
  if(op === "<=") return "<= significa menor o igual.";
  if(op === "&&") return "&& es AND: ambas condiciones deben ser true.";
  if(op === "||") return "|| es OR: al menos una condición debe ser true.";
  if(op === "!") return "! es NOT: invierte true/false.";
  return "Operador correcto.";
}

function next(){
  if(current < levels.length - 1){
    current++;
    loadLevel();
  }else{
    finish();
  }
}

function finish(){
  titleBox.textContent = "¡Carnival completado!";
  mascotBox.textContent = "🏆";
  categoryBox.textContent = "Fin del juego";
  instructionBox.textContent = "Completaste los operadores básicos de JavaScript.";
  beforeBox.textContent = "operadores";
  blank.textContent = "✓";
  afterBox.textContent = "dominados";
  goalBox.textContent = "true";
  feedback.className = "feedback ok";
  feedback.textContent = "🎉 Ya practicaste +, -, /, %, >, <, ==, !=, >=, <=, &&, || y !.";
  scene.className = "carnival-scene success";
  checkBtn.classList.add("hidden");
  nextBtn.classList.add("hidden");
  hintBtn.classList.add("hidden");
  progressBar.style.width = "100%";
  launchConfetti();
}

function reset(){
  current = 0;
  selected = "";
  completed = new Set();
  tickets = 0;
  ticketsBox.textContent = "0";
  hintBtn.classList.remove("hidden");
  buildOperatorButtons();
  loadLevel();
}

function launchConfetti(){
  const pieces = ["🎟️","🎈","⭐","🎪","🍿","🎯","✨","🧸"];

  for(let i = 0; i < 42; i++){
    const piece = document.createElement("span");
    piece.className = "piece";
    piece.textContent = pieces[Math.floor(Math.random() * pieces.length)];
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.animationDelay = Math.random() * .25 + "s";
    piece.style.fontSize = (Math.random() * 1.1 + .9) + "rem";
    confetti.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 1700);
  }
}

checkBtn.addEventListener("click", check);
nextBtn.addEventListener("click", next);
hintBtn.addEventListener("click", showHint);
resetBtn.addEventListener("click", reset);

blank.addEventListener("click", () => {
  feedback.className = "feedback hint";
  feedback.textContent = "👇 Elige un operador de la lista de abajo.";
});

buildOperatorButtons();
loadLevel();
