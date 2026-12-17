window.SITE = {
  nome: "Real Grandeza",

  whatsapp: {
    numero: "5527997973745", // só dígitos
    mensagem: "Olá! Vim pelo site da Real Grandeza.",
  },

  contato: {
    // E-mail que recebe o formulário (FormSubmit: o 1º envio pede ativação nesse e-mail).
    // Se ficar vazio, o formulário abre o WhatsApp com a mensagem preenchida.
    email: "contato@padariarealgrandeza.com.br",
    // Opcional: chave do Web3Forms (https://web3forms.com). Se vazio, usa FormSubmit.
    web3formsChave: "",
    assunto: "Novo contato pelo site Real Grandeza",
  },

  frames: {
    total: 160, // valor impresso pelo fatiar_frames.sh
    desktop: "assets/frames/desktop/f_{n}.webp",
    mobile: "assets/frames/mobile/f_{n}.webp",
  },
};
