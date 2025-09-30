type Us = {
    anoQueNasceu: number;
}

function calculaIdadeDoUsuario(usuario: Us) {
    const anoAtual = new Date().getFullYear();
    console.log(anoAtual - usuario.anoQueNasceu);
}

calculaIdadeDoUsuario({ anoQueNasceu: 2005});