function verificarAprovacao(){
    let nota = document.getElementById("nota").value
    console.log("Resultado  ", nota)

    if(nota >= 7){
        document.getElementById("resultado").innerHTML = "Aluno foi aprovado!!";
        alert("Aluno foi aprovado!!")
    }else{

        document.getElementById("resultado").innerHTML = "Aluno Reprovado.";
        alert("Aluno Reprovado.")
    }
}




