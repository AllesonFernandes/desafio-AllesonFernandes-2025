class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { especie: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { especie: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { especie: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { especie: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { especie: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { especie: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { especie: "jabuti", brinquedos: ["SKATE", "RATO"] }
    }
  };

  requisitosMinimos(brinquedosPessoa, brinquedosAnimal, respeitarOrdem = true) {
    if (respeitarOrdem) {
      let pessoa = 0;

      for (let i = 0; i < brinquedosAnimal.length; i++) {
        let encontrado = false;

        for (let x = pessoa; x < brinquedosPessoa.length; x++) {
          if (brinquedosPessoa[x] === brinquedosAnimal[i]) {
            pessoa = x + 1;
            encontrado = true;
            break;
          }
        }
        if (!encontrado) return false;
      }
      return true;
    }
  };


  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const pessoa1 = brinquedosPessoa1.split(",");
    const pessoa2 = brinquedosPessoa2.split(",");
    const nomesAnimais = ordemAnimais.split(",");


    for (const nome of nomesAnimais) {
      if (!this.animais[nome]) return { erro: "Animal inválido" };
    };

    const resultado = [];

    for (const nome of nomesAnimais) {
      const animal = this.animais[nome];
      let dono = "abrigo";

      const p1Atende = this.requisitosMinimos(pessoa1, animal.brinquedos, animal.especie !== "jabuti");
      const p2Atende = this.requisitosMinimos(pessoa2, animal.brinquedos, animal.especie !== "jabuti");

      if (p1Atende && !p2Atende) dono = "pessoa 1";
      else if (p2Atende && !p1Atende) dono = "pessoa 2";

      resultado.push(nome + " - " + dono);
    };

    return { lista: resultado.sort() };
  }
};

export { AbrigoAnimais as AbrigoAnimais };
