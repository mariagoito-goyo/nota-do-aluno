const readline = require('readline/promises');
const { stdin: input, stdout: output } = require('process');

async function executar() {
  // Cria a interface de leitura do terminal
  const rl = readline.createInterface({ input, output });
  const totalAlunos = 10;
  let notas = [];

  // Loop para coletar as notas dos 10 alunos
  for (let i = 1; i <= totalAlunos; i++) {
    let notaValida = false;

    while (!notaValida) {
      // Aguarda a digitação do usuário
      let entrada = await rl.question(`Digite a nota do aluno ${i} (0 a 10): `);
      let nota = parseFloat(entrada);

      // Validação da nota
      if (!isNaN(nota) && nota >= 0 && nota <= 10) {
        notas.push(nota);
        notaValida = true;
      } else {
        console.log(
          '❌ Nota inválida! Por favor, digite um número entre 0 e 10.'
        );
      }
    }
  }

  // Fecha o terminal após coletar todas as notas
  rl.close();

  // Processamento dos dados
  let soma = notas.reduce((acc, curr) => acc + curr, 0);
  let mediaTurma = soma / notas.length;
  let maiorNota = Math.max(...notas);
  let menorNota = Math.min(...notas);
  let acimaDaMedia = notas.filter((nota) => nota > 7).length;

  // Exibição dos resultados
  console.log('\n=============================');
  console.log('    RESULTADOS DA TURMA      ');
  console.log('=============================');
  console.log(`● Média da turma: ${mediaTurma.toFixed(2)}`);
  console.log(`● Maior nota: ${maiorNota.toFixed(2)}`);
  console.log(`● Menor nota: ${menorNota.toFixed(2)}`);
  console.log(`● Alunos com nota acima de 7: ${acimaDaMedia}`);
}
// Executa o programa
executar();
