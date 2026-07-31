class Aluno {
  constructor(nome, curso, nota) {
    this.nome = nome;
    this.curso = curso;
    this.nota = Number(nota);
  }

  verificarAprovacao() {
    if (this.nota >= 7) {
      return "Aprovado(a)";
    } else {
      return "Recuperação";
    }
  }
}

const formAluno = document.getElementById("formAluno");
const listaAlunos = document.getElementById("listaAlunos");

function renderizarAluno(aluno) {
  const status = aluno.verificarAprovacao();
  const classeStatus = status === "Aprovado(a)" ? "aprovado" : "recuperacao";

  const cardAluno = document.createElement("div");
  cardAluno.className = `aluno-item ${classeStatus}`;

  cardAluno.innerHTML = `
    <div class="aluno-nome">${aluno.nome}</div>
    <div class="aluno-info"><strong>Curso:</strong> ${aluno.curso}</div>
    <div class="aluno-info"><strong>Nota:</strong> ${aluno.nota.toFixed(1)}</div>
    <span class="status-badge ${classeStatus}">${status}</span>
  `;

  listaAlunos.prepend(cardAluno);
}

formAluno.addEventListener("submit", (e) => {
  e.preventDefault();

  const nomeInput = document.getElementById("nome").value;
  const cursoInput = document.getElementById("curso").value;
  const notaInput = document.getElementById("nota").value;

  const novoAluno = new Aluno(nomeInput, cursoInput, notaInput);

  renderizarAluno(novoAluno);

  formAluno.reset();
});

const joao = new Aluno("João", "Desenvolvimento de Sistemas", 8);
renderizarAluno(joao);