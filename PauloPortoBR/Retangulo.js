class Retangulo {
     constructor (nome, largura, altura) {
        this.nome = nome;
        this.largura = largura;
        this.altura = altura;
     }
   obterNome(){
    console.log("Nome: " + this.nome);
    }
   calcularPerimetro(){
    let per = (this.largura*2) + (this.altura*2)
    console.log("Perimetro: " + per);
   }
   calcularArea(){
    let area = (this.largura*this.altura)
    console.log("Area: " + area);
   }
   atualizarLargura(novaLargura){
    this.largura = Number(prompt("Digite a nova largura: "));
    console.log("Nova largura: " + this.largura);
   }
   atualizarAltura(novaAltura){
    this.altura = Number(prompt("Digite a nova altura: "));
    console.log("Nova altura: " + this.altura);
   }
}

let r1 = new Retangulo("p1", 2, 3);

r1.obterNome();
r1.calcularPerimetro();
r1.calcularArea();
r1.atualizarLargura();
r1.atualizarAltura();
r1.calcularPerimetro();
r1.calcularArea();

