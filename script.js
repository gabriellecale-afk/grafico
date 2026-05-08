const botao = document.getElementById("btnGerar");

let listaAlunosCadastrados = [];


botao.addEventListener("click", function () {
    gerarGrafico();
    cadastrarAluno();
});

function gerarGrafico() {

    let nota1 = Number(document.getElementById("nota1").value);
    let nota2 = Number(document.getElementById("nota2").value);
    let media = (nota1 + nota2) / 2;
    const canvas = document.getElementById("grafico");
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let altura1 = nota1 * 20;
    let altura2 = nota2 * 20;
    let alturaMedia = media * 20;

    ctx.fillStyle = "yellow";
    ctx.fillRect(50, 250 - altura1, 80, altura1);

    ctx.fillStyle = "green";
    ctx.fillRect(180, 250 - altura2, 80, altura2);

    ctx.fillStyle = "blue";
    ctx.fillRect(310, 250 - alturaMedia, 80, alturaMedia);

    ctx.fillStyle = "black";
    ctx.font = "18px Arial";
    ctx.fillText("Nota 1", 55, 270);
    ctx.fillText("Nota 2", 185, 270);
    ctx.fillText("Média", 320, 270);

    ctx.fillText(nota1, 75, 240 - altura1);
    ctx.fillText(nota2, 205, 240 - altura2);
    ctx.fillText(media.toFixed(1), 330, 240 - alturaMedia);

}

function cadastrarAluno() {
    let nome = document.getElementById("nome").value;
    let nota1 = Number(document.getElementById("nota1").value);
    let nota2 = Number(document.getElementById("nota2").value);
    let media = (nota1 + nota2) / 2;

    if (nome === "") {
        alert("Por favor, digite o nome do aluno!");
        return;
    }


    const novoAluno = {
        nome: nome,
        media: media.toFixed(1)
    };


    listaAlunosCadastrados.push(novoAluno);


    exibirLista();


    document.getElementById("nome").value = "";
}

function exibirLista() {
    const ul = document.getElementById("ulAlunos");
    ul.innerHTML = "";

    listaAlunosCadastrados.forEach((aluno) => {
        let li = document.createElement("li");
        li.textContent = `Aluno: ${ aluno.nome } | Média: ${ aluno.media }`;
        ul.appendChild(li);
    });}