document.addEventListener("DOMContentLoaded", () => {
  const botoesFiltro = document.querySelectorAll(".btn-filtro");
  const linhasTabela = document.querySelectorAll("#tabela-folha tbody tr");
  const contadorLinhas = document.getElementById("contador-linhas");
  const btnRegras = document.getElementById("btn-regras");
  const painelRegras = document.getElementById("painel-regras");
  const totalFuncionarios = linhasTabela.length;

  // Filtro por setor com mudança de cor no botão ativo
  botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
      const setorSelecionado = botao.dataset.setor;

      botoesFiltro.forEach((b) => b.classList.remove("ativo"));
      botao.classList.add("ativo");

      let visiveis = 0;
      linhasTabela.forEach((linha) => {
        const corresponde =
          setorSelecionado === "Todos" || linha.dataset.setor === setorSelecionado;

        linha.classList.toggle("oculta", !corresponde);
        if (corresponde) {
          visiveis += 1;
        }
      });

      contadorLinhas.textContent = `Exibindo ${visiveis} de ${totalFuncionarios} funcionários`;
    });
  });

  // Botão de mostrar/ocultar regras com mudança de cor e texto
  btnRegras.addEventListener("click", () => {
    const aberto = !painelRegras.classList.contains("oculto");

    painelRegras.classList.toggle("oculto", aberto);
    btnRegras.classList.toggle("ativo", !aberto);
    btnRegras.setAttribute("aria-expanded", String(!aberto));
    btnRegras.textContent = aberto ? "Ver Regras e Taxas" : "Ocultar Regras e Taxas";
  });

  // Destaque suave ao clicar em uma linha da tabela
  linhasTabela.forEach((linha) => {
    linha.addEventListener("click", () => {
      linha.classList.toggle("linha-selecionada");
    });
  });
});
