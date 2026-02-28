const params = {
    "cia": 1093361,
    "ciaDv": 70
};

const url = "https://cors-anywhere.herokuapp.com/https://apiidestudantil.fortaleza.ce.gov.br/etu/disc/fichaAluno/obter"
async function pegadados(params) {
    try {
        const resposta = await fetch(url, {
            method: 'POST',
            body: JSON.stringify(params), // Correção principal no código aqui
            headers: {
                "Content-Type": "application/json"
            } 
        });

        if (!resposta.ok) {
            alert("QUEBROU");
            return;
        }

        const dadosDoUsuario = await resposta.json();
        console.log(dadosDoUsuario);

    } catch (erro) {
        console.error("Erro na requisição:", erro);
    }
}

pegadados(params);