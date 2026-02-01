/* A tabela do IMC (Índice de Massa Corporal) classifica o peso de adultos com base na fórmula (peso/altura²), 
variando de abaixo do peso (<18,5) a obesidade grau III/mórbida (>40), com faixas como Normal/Eutrófico (18,5-24,9),
 Sobrepeso (25-29,9) e Obesidade Grau I (30-34,9) e Grau II (35-39,9).
 É importante lembrar que o IMC tem limitações e não se aplica igualmente a crianças, idosos ou atletas,
  que têm tabelas específicas, e o resultado deve ser interpretado com um profissional de saúde.

Tabela de Classificação do IMC (Adultos)
Menor que 18,5: Abaixo do Peso (Magreza)
18,5 – 24,9: Peso Normal (Eutrófico/Saudável)
25,0 – 29,9: Sobrepeso
30,0 – 34,9: Obesidade Grau I
35,0 – 39,9: Obesidade Grau II (Severa)
Maior que 40,0: Obesidade Grau III (Mórbida) */

const peso = 73.2;
const altura = 1.74;
const imc = Number((peso / (altura * altura)).toFixed(2));

switch (true) {
    case imc < 18.5:
        console.log("Abaixo do Peso (Magreza)");
        break;

    case imc >= 18.5 && imc <= 24.9 :
        console.log("Peso Normal (Eutrófico/Saudável)");
        break;

    case imc >= 25.0 && imc <= 29.9 :
        console.log("Sobrepeso");
        break;

    case imc >= 30.0 && imc <= 34.9 :
        console.log("Obesidade Grau I");
        break;

    case imc >= 35.0 && imc <= 39.9 :
        console.log(" Obesidade Grau II (Severa) ");
        break;

    case imc >=  40.0:
        console.log("Obesidade Grau III (Mórbida)");
        break;

}