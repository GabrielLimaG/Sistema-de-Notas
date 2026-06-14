document.addEventListener('DOMContentLoaded', () => {
    const table = document.querySelector('#table tbody');

    table.addEventListener('input', (e) => {
        const row = e.target.closest('tr');
        if (!row) return;

        const prova1Input = row.querySelector('.nota1 input');
        const prova2Input = row.querySelector('.nota2 input');
        const exameInput = row.querySelector('.exame input');
        const faltasInput = row.querySelector('.faltas input');
        const mediaInput = row.querySelector('.media input');

        let prova1 = parseFloat(prova1Input.value) || 0;
        let prova2 = parseFloat(prova2Input.value) || 0;
        let exame = parseFloat(exameInput.value) || 0;
        let faltas = parseInt(faltasInput.value) || 0;

        if (prova1 > 10) {
            prova1Input.value = "10";
            prova1 = 10;
        } else if (prova2 > 10) {
            prova2Input.value = "10";
            prova2 = 10;
        } else if (exame > 10) {
            exameInput.value = "10";
            exame = 10;
        } else if (faltas > 16) {
            faltasInput.value = "16";
            faltas = 16;
        }

        if (prova1 && prova2 && exame && faltasInput) {
            let media = (prova1 + prova2 + exame) / 3;
            media -= Math.floor(faltas / 3) * 0.5;
            mediaInput.value = Math.max(media, 0).toFixed(2);
        } else if (mediaInput) {
            mediaInput.value = '';
        }
        const inputs = table.querySelectorAll('input[type="text"], input[type="number"]');
        inputs.forEach(input => {
            input.addEventListener('keydown', (e) => {
                const invalidKeys = ['-', '/', ',', '.'];
                if (invalidKeys.includes(e.key)) {
                    e.preventDefault();
                }
            });
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const table = document.querySelector('#table tbody');
    const selectDisciplina = document.getElementById('select-disci');

    const dadosDisciplinas = JSON.parse(localStorage.getItem('dadosDisciplinas')) || { IA: [], LP: [], PC: [] };
    const capturarDados = () => [...table.querySelectorAll('tr')].map(tr => 
        [...tr.querySelectorAll('input')].map(input => input.value)
    );
    const salvar = () => localStorage.setItem('dadosDisciplinas', JSON.stringify(dadosDisciplinas));

    document.getElementById('Salvar').addEventListener('click', () => {
        dadosDisciplinas[selectDisciplina.value] = capturarDados();
        salvar();
    });
    document.getElementById('Limpar').addEventListener('click', () => {
        dadosDisciplinas[selectDisciplina.value] = [];
        salvar();
        table.querySelectorAll('input').forEach(input => input.value = '');
    });
    selectDisciplina.addEventListener('change', () => {
        const dados = dadosDisciplinas[selectDisciplina.value];
        dados.length ? preencherDados(dados) : table.querySelectorAll('input').forEach(input => input.value = '');
    });
    const preencherDados = dados => dados.forEach((linha, i) => 
        linha.forEach((valor, j) => table.querySelectorAll('tr')[i].querySelectorAll('input')[j].value = valor)
    );

    preencherDados(dadosDisciplinas[selectDisciplina.value]);
});