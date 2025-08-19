// "Acorddar",
//   " Orar",
//   "Alogamentos",
//   "Coridas",
//   "Exercicios",
function horas() {
  let horas;
  const data = new Date(Date.now());
  horas = `${data.getHours().toLocaleString().padStart(2, "0")}:${data
    .getMinutes()
    .toLocaleString()
    .padStart(2, "0")}:${data.getSeconds().toLocaleString().padStart(2, "0")}`;

  document.querySelector(".tempo-contando").innerText = horas;
  if (horas == "23:59:59") localStorage.removeItem("Validação");
  return horas;
}
function semana() {
  let semana;
  const data = new Date(Date.now());
  semana = data.toLocaleDateString("pt-MZ", { weekday: "long" });
  document.querySelector(".semana").innerText = semana;
}
semana();
setInterval(horas, 1000);

//
const dadosD = localStorage.getItem("Diurno");
const arrayDiurno = dadosD ? JSON.parse(dadosD) : [];
const dadosN = localStorage.getItem("Noturno");
const arrayNoturno = dadosN ? JSON.parse(dadosN) : [];
const arrayRotina = JSON.parse(localStorage.getItem("Rotina")) || [];

// Manipulando o DOM dos rituais
const tarefasManha = document.querySelector(".tarefas-manha");
const tarefasNoite = document.querySelector(".tarefas-noite");
const adicionarDiurno = document.querySelector(".add-dia");
const adicionarNoturno = document.querySelector(".add-noite");
const ritualDiurno = document.querySelector(".ritual-diurno");
const ritualNoturno = document.querySelector(".ritual-noturno");
const formulario = document.querySelector(".formulario");
const ulFormulario = formulario.querySelector("ul");
const ulFormulario1 = formulario.querySelector("ul");
const cancel = formulario.querySelector(".cancelar");
const conclui = formulario.querySelector(".concluir");

// criar a LI
function criarLi(tarefa) {
  const li = document.createElement("li");
  li.innerHTML = tarefa;
  return li;
}
// escutando eventos

// adicionarDiurno.addEventListener("click", adicionarTrDiurna);
ritualDiurno.addEventListener("click", adicionarTrDiurna);
ritualNoturno.addEventListener("click", adicionarTrNoturna);
formulario.addEventListener("submit", hadleSubmit);
ulFormulario.addEventListener("click", ulEvent);
ulFormulario1.addEventListener("click", ulEvent1);

cancel.addEventListener("click", cancelar);
conclui.addEventListener("click", concluir);

// ACTUALIZAR FORM
function atualizarUlFormulario(array) {
  ulFormulario.innerHTML = "";
  array.forEach((tarefa, index) => {
    const li = document.createElement("li");
    li.innerText = tarefa;
    const butn = document.createElement("button");
    butn.type = "button";
    butn.innerText = "X";
    li.className = "lista";
    butn.id = `${index}`;
    butn.className = "btn-delete";
    li.appendChild(butn);
    ulFormulario.appendChild(li);
  });
}
// deletando tarefas
function ulEvent(e) {
  if (e.target.classList.contains("btn-delete")) {
    const index = parseInt(e.target.id, 10);
    arrayDiurno.splice(index, 1);
    localStorage.setItem("Diurno", JSON.stringify(arrayDiurno));
    e.target.parentElement.remove();
  }
  if (e.target.classList.contains("lista")) {
    const input = formulario.querySelector("input");
    input.value = e.target.childNodes[0].textContent.trim();
    input.focus();
    input.onblur = function () {
      e.target.childNodes[0].textContent = input.value + "";
      const index = Array.from(ulFormulario.children).indexOf(e.target);
      arrayDiurno[index] = input.value;
      localStorage.setItem("Diurno", JSON.stringify(arrayDiurno));
      input.onblur = null;
    };
  }
}
function ulEvent1(e) {
  if (e.target.classList.contains("btn-delete")) {
    const index = parseInt(e.target.id, 10);
    arrayNoturno.splice(index, 1);
    localStorage.setItem("Noturno", JSON.stringify(arrayNoturno));
    e.target.parentElement.remove();
  }
  if (e.target.classList.contains("lista")) {
    const input = formulario.querySelector("input");
    input.value = e.target.childNodes[0].textContent.trim();
    input.focus();
    input.onblur = function () {
      e.target.childNodes[0].textContent = input.value + "";
      const index = Array.from(ulFormulario.children).indexOf(e.target);
      arrayNoturno[index] = input.value;
      localStorage.setItem("Noturno", JSON.stringify(arrayNoturno));
      input.onblur = null;
    };
  }
}
// Cancelando
function cancelar() {
  formulario.classList.contains("dia")
    ? formulario.classList.toggle("dia")
    : formulario.classList.toggle("noite");
  cancel.type = "reset";
  formulario.classList.toggle("hiden");
  document.body.style.overflow = "auto";
  const over = document.querySelector(".over");
  over.classList.toggle("overlay");
}
// Concluir
function concluir() {
  formulario.classList.contains("dia")
    ? formulario.classList.toggle("dia")
    : formulario.classList.toggle("noite");
  document.body.style.overflow = "auto";
  const over = document.querySelector(".over");
  over.classList.toggle("overlay");

  formulario.classList.toggle("hiden");
}
// Submição de formularios
function hadleSubmit(e) {
  e.preventDefault();
  let array;
  const input = formulario.querySelector("input");
  if (!input) return;
  if (formulario.classList.contains("dia")) {
    array = arrayDiurno;
    arrayDiurno.push(input.value);
    // formulario.classList.remove("dia");
    input.value = "";
    localStorage.setItem("Diurno", JSON.stringify(arrayDiurno));
  }
  if (formulario.classList.contains("noite")) {
    array = arrayNoturno;
    arrayNoturno.push(input.value);
    // formulario.classList.remove("dia");
    input.value = "";
    localStorage.setItem("Noturno", JSON.stringify(arrayNoturno));
  }
  atualizarUlFormulario(array);
  console.log(arrayNoturno);
}
// Adicionando Tarefas
function adicionarTrDiurna() {
  document.body.style.overflow = "hidden";
  const over = document.querySelector(".over");
  over.classList.toggle("overlay");
  const novaArray = [...arrayDiurno];
  const ul = formulario.querySelector("ul");
  formulario.classList.toggle("hiden");
  formulario.classList.toggle("dia");
  ul.innerHTML = "";
  novaArray.map((e, index) => {
    const li = document.createElement("li");
    const butn = document.createElement("button");
    butn.type = "button";
    butn.innerText = "X";
    li.innerHTML += e;
    li.className = "lista";
    butn.id = `${index}`;
    butn.className = "btn-delete";

    li.appendChild(butn);
    ul.appendChild(li);
  });
}
function adicionarTrNoturna() {
  document.body.style.overflow = "hidden";
  const over = document.querySelector(".over");
  over.classList.toggle("overlay");

  const novaArray = [...arrayNoturno];
  const ul = formulario.querySelector("ul");
  formulario.classList.toggle("hiden");
  formulario.classList.toggle("noite");

  ul.innerHTML = "";
  novaArray.map((e, index) => {
    const li = document.createElement("li");
    const butn = document.createElement("button");
    butn.type = "button";
    butn.innerText = "X";
    li.innerHTML += e;
    li.className = "lista";
    butn.id = `${index}`;
    butn.className = "btn-delete";

    li.appendChild(butn);
    ul.appendChild(li);
  });
}

(function () {
  arrayDiurno.length > 0
    ? adicionarDiurno.classList.add("hiden")
    : adicionarDiurno.classList.remove("hiden");

  arrayNoturno.length > 0
    ? adicionarNoturno.classList.add("hiden")
    : adicionarNoturno.classList.remove("hiden");
})();

// Mapeando os Rituais
function load() {
  arrayDiurno.map((e) => {
    tarefasManha.appendChild(criarLi(e));
  });

  arrayNoturno.map((e) => {
    tarefasNoite.appendChild(criarLi(e));
  });
}
setInterval(() => {
  tarefasManha.innerHTML = "";
  tarefasNoite.innerHTML = "";
  load();
}, 2000);

// main da pagina(lista checagem)
let lvalidacao = [];
const listacomp = localStorage.getItem("Validação");
// for (let e; e >= lvalidacao.length; e++) {
//   if (e == "null" || e == "undefined" || e == "empty") {
//     console.log(lvalidacao[e]);
//     lvalidacao[e].splice(e, 1);
//     localStorage.setItem("Validação", JSON.stringify(lvalidacao));
//   }
// }
if (listacomp) {
  try {
    lvalidacao = JSON.parse(listacomp);
  } catch {
    lvalidacao = [];
    localStorage.removeItem("Validação");
  }
}
console.log(lvalidacao);
const arrayListaCompleta = [...arrayDiurno, ...arrayRotina, ...arrayNoturno];

for (let lista of arrayListaCompleta) {
  if (!lvalidacao.some((e) => e.tarefa === lista)) {
    lvalidacao.push({ tarefa: lista, classificacao: "" });
  }
}

lvalidacao = lvalidacao.filter((e) => arrayListaCompleta.includes(e.tarefa));
localStorage.setItem("Validação", JSON.stringify(lvalidacao));

console.log(lvalidacao);

const mainTarefas = document.querySelector(".tarefas");
const ulTarefaas = mainTarefas.querySelector("ul");
const feito = mainTarefas.querySelector(".feito");
const naoFeito = mainTarefas.querySelector(".nao-feito");
// Escutando
mainTarefas.addEventListener("click", (e) => {
  const el = e.target;
  console.log(el);
  colorar();
  function colorar() {
    if (el.classList.contains("feito")) {
      const index = el.parentElement.id;
      const div = el.parentElement;
      const li = el.parentElement.parentElement;
      lvalidacao[index].classificacao = "cheked";
      localStorage.setItem("Validação", JSON.stringify(lvalidacao));
      el.style.background = "#41e600d0";
      li.style.background = "#41e6003a";
      li.style.color = "rgba(145, 145, 145, 0.933)";
      setTimeout(() => {
        li.style.pointerEvents = "none";
        div.innerHTML = "";
      }, 3000);

      console.log(lvalidacao);
    }
    if (el.classList.contains("nao-feito")) {
      const index = el.parentElement.id;
      const div = el.parentElement;
      const li = el.parentElement.parentElement;
      lvalidacao[index].classificacao = "uncheked";
      localStorage.setItem("Validação", JSON.stringify(lvalidacao));
      el.style.background = "#e60026d0";
      li.style.background = "#e600263f";
      li.style.color = "rgba(145, 145, 145, 0.933)";
      setTimeout(() => {
        li.style.pointerEvents = "none";
        div.innerHTML = "";
      }, 3000);
      console.log(lvalidacao);
    }
  }
});
function criarListaCompleta() {
  ulTarefaas.innerHTML = "";

  lvalidacao.map((e, index) => {
    const div = document.createElement("div");
    const span = document.createElement("span");
    const span1 = document.createElement("span");
    const li = document.createElement("li");

    // const tudo = ;
    span.innerText = "✔";
    span1.innerText = "✖";

    span.classList.add("feito");
    span1.classList.add("nao-feito");
    div.id = index;
    div.append(span, span1);
    li.innerHTML = e.tarefa;
    li.appendChild(div);
    ulTarefaas.appendChild(li);

    if (e.classificacao === "cheked") {
      span.style.background = "#41e600d0";
      li.style.background = "#41e6003a";
      li.style.color = "rgba(145, 145, 145, 0.933)";
      li.style.pointerEvents = "none";
      div.innerHTML = ""; // Remove botões se já checado
    }
    if (e.classificacao === "uncheked") {
      span1.style.background = "#e60026d0";
      li.style.background = "#e600263f";
      li.style.color = "rgba(145, 145, 145, 0.933)";
      li.style.pointerEvents = "none";
      div.innerHTML = ""; // Remove botões se já marcado como não feito
    }
  });
}
lvalidacao.length == 0
  ? (mainTarefas.style.display = "none")
  : (mainTarefas.style.display = "flex");
criarListaCompleta();

// Senção aside
const asideBar = document.querySelector(".aside-tareas");
const ulAside = document.querySelector(".ul-aside");
const rotinaLista = [...lvalidacao];

function checar() {
  rotinaLista.map((e) => {
    let classifica;
    if (!e.classificacao) classifica = "";
    if (e.classificacao == "cheked") {
      classifica = `<span class="chek">✔</span>`;
    }
    if (e.classificacao == "uncheked") {
      classifica = `<span class="unchek">✖</span>`;
    }

    ulAside.appendChild(criarLi(e.tarefa + classifica));
  });
}

setInterval(() => {
  ulAside.innerHTML = "";
  checar();
}, 2000);

// Cria Tarefas
const paiTarefas = document.querySelector(".criacao-rotina");
const botaoCriar = document.querySelector(".botao-criar");

function criarTarefas() {
  const button = document.createElement("button");
  button.classList.add("button-concluir");
  button.innerText = "Concluir";
  arrayRotina.forEach((e, index) => {
    const input = document.createElement("input");
    input.placeholder = "Escreva a Tarefa";
    input.classList.add("digita-rotina");
    input.type = "text";
    input.id = `${index}`;
    input.value = e;

    paiTarefas.append(input, button);
  });
}

for (let rotin in arrayRotina) {
  if (
    arrayRotina[rotin] == "" ||
    arrayRotina[rotin] == null ||
    arrayRotina[rotin] == "empty"
    // arrayRotina[rotin] == "undefined"
  ) {
    arrayRotina.splice(rotin, 1);
  }
  console.log(arrayRotina[rotin]);
}

if (!arrayRotina.length) {
  const button = document.createElement("button");
  button.classList.add("novas-T");
  button.innerHTML = `<span class="material-symbols-outlined"> add_circle </span
              >Adicionar Tarefa`;
  paiTarefas.appendChild(button);
} else {
  const button = document.createElement("button");
  button.classList.add("novas-T");
  button.classList.add("novas-T2");
  button.innerHTML = `<span class="material-symbols-outlined"> add_circle </span
              >`;
  paiTarefas.appendChild(button);
}

// events
botaoCriar.addEventListener("click", () => {
  const over = document.querySelector(".styled");
  over.classList.toggle("overlay");
  paiTarefas.classList.toggle("hiden");
});
paiTarefas.addEventListener("click", (e) => {
  const el = e.target;
  if (el.classList.contains("digita-rotina")) {
    console.log(el.value);
    const index = el.id;
    el.onblur = () => {
      arrayRotina[index] = el.value;

      localStorage.setItem("Rotina", JSON.stringify(arrayRotina));
    };
  }
  if (el.classList.contains("novas-T")) {
    const input = document.createElement("input");
    input.placeholder = "Escreva a Tarefa";
    input.classList.add("digita-rotina");
    input.type = "text";
    input.id = arrayRotina.length;
    // el.onblur = () => {
    //   arrayRotina.push(input.value);
    //   localStorage.setItem("Rotina", JSON.stringify(arrayRotina));
    // };
    paiTarefas.appendChild(input);
  }
  if (el.classList.contains("button-concluir")) {
    document.body.style.overflow = "auto";
    const over = document.querySelector(".styled");
    over.classList.toggle("overlay");
    paiTarefas.classList.toggle("hiden");
  }
  console.log(el);
});
criarTarefas();

// Saudaçoes
const saudaCoes = document.querySelector(".saudacoes");
function bemvindo() {
  document.body.style.overflow = "hidden";
  const over = document.querySelector(".styled");
  over.classList.toggle("overlay2");

  const p = saudaCoes.querySelector("p");
  const button = saudaCoes.querySelector("button");
  const span = saudaCoes.querySelector("span");

  span.innerText = "👋";
  p.innerHTML = "Bem vindo </br>ao</br> RounTinner";
  button.innerText = "Next";
}

saudaCoes.addEventListener("click", (e) => {
  const el = e.target;

  if (el.innerHTML == "Concluir") {
    saudaCoes.classList.add("hiden");
    document.body.style.overflow = "auto";
    const over = document.querySelector(".styled");
    over.classList.toggle("overlay2");
    document.body.style.overflow = "auto";
  }
  if (el.innerHTML == "Next") {
    const p = saudaCoes.querySelector("p");
    const button = saudaCoes.querySelector("button");
    const span = saudaCoes.querySelector("span");

    span.innerText = "😊";
    p.innerText = "Sertifique-se de criar primeiro Os rituais";
    button.innerText = "Concluir";
  }
});

if (lvalidacao.length === 0) {
  bemvindo();
  saudaCoes.classList.remove("hiden");
}
