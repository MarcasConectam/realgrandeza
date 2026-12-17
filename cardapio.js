/*
  Cardápio da Real Grandeza.
  Para mostrar um preço, preencha "preco" (ex.: "R$ 8,50"). Vazio = o preço não aparece.
  Fonte: CARDAPIO REAL GRANDEZA.pdf
*/
window.CARDAPIO = [
  {
    id: "chapa",
    nome: "Na chapa",
    grupos: [
      {
        titulo: "Real Grandeza na chapa",
        itens: [
          { cod: "C1", nome: "Pão francês na chapa com manteiga", desc: "O clássico da padaria: pão francês dourado na chapa com manteiga no ponto certo.", preco: "" },
          { cod: "C2", nome: "Pão francês na chapa com requeijão", desc: "Pão francês na chapa com camada generosa de requeijão cremoso.", preco: "" },
          { cod: "C3", nome: "Pão de forma na chapa", desc: "Duas fatias de pão de forma douradas na manteiga. Simples, direto e confortável.", preco: "" },
          { cod: "C4", nome: "Torrada da casa", desc: "Pão francês fatiado, tostado na chapa e servido com manteiga à parte.", preco: "" },
          { cod: "C5", nome: "Misto quente tradicional", desc: "Pão de forma, presunto e muçarela na chapa até derreter.", preco: "" },
          { cod: "C6", nome: "Queijo quente", desc: "Pão de forma com muçarela dourada na chapa.", preco: "" },
          { cod: "C7", nome: "Misto turbinado", desc: "Pão de forma com presunto, muçarela e ovo na chapa.", preco: "" },
        ],
      },
      {
        titulo: "Opções sem pão",
        itens: [{ cod: "C8", nome: "Omelete simples", desc: "Omelete de 2 ovos com muçarela e tomate.", preco: "" }],
      },
      {
        titulo: "Especial da Grandeza",
        itens: [{ cod: "C9", nome: "Linguiça na chapa com queijo", desc: "Pão francês com linguiça fatiada na chapa, muçarela e vinagrete simples.", preco: "" }],
      },
      {
        titulo: "Combos da chapa",
        itens: [
          { cod: "C10", nome: "Café da manhã essencial", desc: "Pão francês na chapa com manteiga + café coado pequeno.", preco: "" },
          { cod: "C11", nome: "Misto + café", desc: "Misto quente tradicional + café coado médio.", preco: "" },
          { cod: "C12", nome: "X-Burger + refrigerante", desc: "X-Burger + refrigerante lata.", preco: "" },
        ],
      },
    ],
  },
  {
    id: "almoco",
    nome: "Almoço",
    grupos: [
      {
        titulo: "Almoço da Real Grandeza",
        itens: [
          { cod: "A1", nome: "Bife acebolado da casa", desc: "Arroz, feijão, bife bovino acebolado, batata frita ou purê, salada simples.", preco: "" },
          { cod: "A2", nome: "Frango grelhado simples", desc: "Arroz, feijão, filé de frango grelhado, farofa de manteiga, salada simples.", preco: "" },
          { cod: "A3", nome: "Carne de panela", desc: "Arroz, feijão, carne de panela (músculo ou acém) bem cozida, purê de batata, salada simples.", preco: "" },
          { cod: "A4", nome: "Bife à cavalo da Grandeza", desc: "Arroz, feijão, bife bovino, ovo frito, batata frita, salada simples.", preco: "" },
        ],
      },
      {
        titulo: "Especiais",
        itens: [
          { cod: "A5", nome: "Estrogonofe de frango da Grandeza", desc: "Estrogonofe de frango, arroz, brócolis, batata palha.", preco: "" },
          { cod: "A6", nome: "Picadinho de carne de sol", desc: "Carne de sol bovina em cubinhos acebolada, arroz, feijão, ovo mexido ou frito, farofa, salada simples.", preco: "" },
        ],
      },
      {
        titulo: "Saudáveis",
        itens: [
          { cod: "A7", nome: "Frango grelhado fit", desc: "Filé de frango grelhado, arroz, feijão, mix de folhas, tomate, cenoura, pepino.", preco: "" },
          { cod: "A8", nome: "Omelete da casa", desc: "Omelete de 2 ovos com queijo e tomate, arroz, feijão, salada simples.", preco: "" },
          { cod: "A9", nome: "Mix de folhas com proteína da Grandeza", desc: "Mix de folhas, tomate, cenoura ralada, frango desfiado ou grelhado em tiras, croutons de pão da casa.", preco: "" },
        ],
      },
      {
        titulo: "Turbine o seu almoço",
        itens: [
          { nome: "Ovo frito ou mexido", preco: "" },
          { nome: "Banana à milanesa", preco: "" },
          { nome: "Porção extra de batata frita", preco: "" },
          { nome: "Farofa crocante da casa", preco: "" },
          { nome: "Feijão extra", preco: "" },
          { nome: "Salada extra", preco: "" },
        ],
      },
    ],
  },
  {
    id: "dia-a-dia",
    nome: "Dia a dia",
    grupos: [
      {
        titulo: "Dia a dia Real Grandeza",
        itens: [
          { cod: "D1", nome: "Pão de queijo", desc: "Clássico da padaria, perfeito para qualquer hora do dia.", preco: "" },
          { cod: "D2", nome: "Brioche", desc: "Macio, levemente adocicado e ótimo para acompanhar café.", preco: "" },
          { cod: "D3", nome: "Coxinha", desc: "Clássico absoluto da nossa padaria, peça logo antes que acabe.", preco: "" },
          { cod: "D4", nome: "Enrolado de salsicha", desc: "Tradicional, prático e muito popular por aqui.", preco: "" },
          { cod: "D5", nome: "Pastel de forno", desc: "Salgado assado que carrega nossa tradição.", preco: "" },
          { cod: "D6", nome: "Empada", desc: "Massa delicada e recheio bem servido.", preco: "" },
          { cod: "D7", nome: "Bolo do dia", desc: "Sabores clássicos de padaria para acompanhar café.", preco: "" },
        ],
      },
    ],
  },
  {
    id: "cafes",
    nome: "Cafés",
    grupos: [
      {
        titulo: "Cafés da Real Grandeza",
        itens: [
          { nome: "Café coado pequeno", desc: "O essencial do balcão.", preco: "" },
          { nome: "Café coado médio", desc: "Para acompanhar melhor os lanches e combos.", preco: "" },
          { nome: "Café com leite", desc: "Clássico de café da manhã da Grandeza.", preco: "" },
          { nome: "Pingado", desc: "Padaria de verdade precisa ter.", preco: "" },
          { nome: "Cappuccino", desc: "Cremoso, saboroso e perfeito para acompanhar um pão na chapa.", preco: "" },
          { nome: "Chocolate quente", desc: "Quentinho, cremoso e aconchegante.", preco: "" },
        ],
      },
    ],
  },
];
