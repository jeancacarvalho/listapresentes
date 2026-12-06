(function () {
  var herodate = document.getElementById("hero-date");
  var heronames = document.getElementById("hero-names");
  var herophotocasal = document.getElementById("hero-photo-casal");
  var herotagline = document.getElementById("hero-tagline");

  var inicioLinkFoto = "https://lh3.googleusercontent.com/d/";

  let dados = null;

  // Função que conecta na planilha e retorna os dados
  async function carregarDadosDaPlanilha() {
    // Substitua pela URL gerada na implantação do Apps Script
    const urlApi =
      "https://script.google.com/macros/s/AKfycbwYmlBV8uvXMvw5UyUhndBO4qDnGuMmaKsdl75ZbmCXAUwOHTIeHmKzrqvSFtcxY6rT/exec";

    try {
      const resposta = await fetch(urlApi);
      if (!resposta.ok) throw new Error("Erro na requisição");

      dados = await resposta.json();
      //console.log("Dados recebidos da planilha privada:", dados);

      // Completa as informação da página
      herodate.innerHTML =
        dados[0][0].Dia + " · " + dados[0][0].Mês + " · " + dados[0][0].Ano;
      heronames.innerHTML = dados[0][0].Noiva + " & " + dados[0][0].Noivo;
      herophotocasal.src = inicioLinkFoto + dados[0][0].FotoAgradecimento;
      herophotocasal.alt = dados[0][0].Noiva + " & " + dados[0][0].Noivo;
      herotagline.innerHTML = dados[0][0].MensagemAgradecimento;
    } catch (erro) {
      console.error("Não foi possível ler a planilha:", erro);
    }
  }

  // Executa a função que conecta na planilha e retorna os dados
  carregarDadosDaPlanilha();

  window.location.replace("https://casamentojessicaelucas.com/");
  
})();
