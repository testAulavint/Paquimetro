/*PAQUIMETRO PREVE O TEMPO DE ESTACIONAMENTO/O CAIXA PREVE O VALOR A PAGAR*/

class pagamento {
  constructor(valor) {
    this.valor = valor;
  }

  imputSaida(valor) {
    document.getElementById("saida").textContent = valor;
  }

  valorInvalido() {
    if (this.valor < 1) {
      document.getElementById("insuficiente").textContent =
        "⚠️ Valor insuficiente! Mínimo: R$ 1,00";
      document.getElementById("insuficiente").style.display = "block";
      document.getElementById("insuficiente").style.color = "red";
    }
  }

  limpar() {
    document.getElementById("numberInput").textContent = "";
  }
  troco(preco) {
    const troco = this.valor - preco;
    if (troco > 0) {
      document.getElementById("saida2").textContent =
        "Troco: R$ " + troco.toFixed(2);
    }
  }

  precoPorTempo(timeOne, timeTwo, timeThree) {
    document.getElementById("insuficiente").style.display = "none";
    if (this.valor >= 3) {
      this.imputSaida(timeThree);
      this.troco(3);
    } else if (this.valor >= 1.75) {
      this.imputSaida(timeTwo);
      this.troco(1.75);
    } else if (this.valor >= 1) {
      this.imputSaida(timeOne);
      this.troco(1);
    } else {
      this.valorInvalido();
    }
    this.limpar();
  }
}

class paquimetro {
  constructor(pagamento) {
    pagamento.precoPorTempo("30 minutos", "60 minutos", "120 minutos");
  }
}

function calcular() {
  const valorDigitado = Number(document.getElementById("numberInput").value);

  const Pagamento1 = new pagamento(valorDigitado);
  const Paquimetro1 = new paquimetro(Pagamento1);

  document.getElementById("numberInput").value = "";
}
