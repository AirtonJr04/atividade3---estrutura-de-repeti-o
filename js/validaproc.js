function validaProc() {

    let idade = 0;
    let genero;
    let salario;

    let totalIdade = 0;
    let totalSalario = 0;
    let qtdPessoas = 0;

    let totalSalarioFeminino = 0;
    let qtdFeminino = 0;

    let totalSalarioMasculino = 0;
    let qtdMasculino = 0;

    menu = "";

    while (menu != "Finalizar") {

        idade = parseInt(prompt("Digite a idade:"));
        console.log("Idade: " + idade);

        genero = prompt("Digite o gênero (M/F):").toUpperCase();
        console.log("Gênero: " + genero);

        salario = parseFloat(prompt("Digite o salário:"));
        console.log("Salário: " + salario);

        totalIdade = (totalIdade + idade);
        totalSalario = totalSalario + salario;
        qtdPessoas++;

        if (genero === "F") {
            totalSalarioFeminino += salario;
            qtdFeminino++;

        } else if (genero === "M") {
            totalSalarioMasculino += salario;
            qtdMasculino++;
        }

        menu = prompt("Para sair digite (Finalizar)")

    }

    let mediaSalario = totalSalario / qtdPessoas;
    let mediaIdade = totalIdade / qtdPessoas;
    let mediaSalarioFeminino = totalSalarioFeminino / qtdFeminino;
    let mediaSalarioMasculino = totalSalarioMasculino / qtdMasculino;

    console.log("Média de salário do grupo: R$ " + mediaSalario.toFixed(2));
    console.log("Média de idade do grupo: " + mediaIdade.toFixed(1) + " anos");
    console.log("Média de salário (Feminino): R$ " + mediaSalarioFeminino.toFixed(2));
    console.log("Média de salário (Masculino): R$ " + mediaSalarioMasculino.toFixed(2));

    return false;
}