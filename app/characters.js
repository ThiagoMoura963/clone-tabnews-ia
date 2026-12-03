const fill = { fill: "currentColor", stroke: "none" };

export const characters = [
  {
    name: "Lukas",
    kind: "spectral",
    animus: "Animus · Lobo",
    chapter: "Capítulo 1",
    caption: "o despertar",
    emblem: (
      <>
        <circle cx="32" cy="38" r="20" {...fill} opacity=".12" />
        <path d="M7 30l4 1.5M6 42h5M57 30l-4 1.5M58 42h-5M12 54l3-2.5M52 54l-3-2.5" opacity=".55" />
        <path d="M19 59V41q0-4 3-4V23q0-3 3-3t3 3v11V19q0-3 3-3t3 3v15V20q0-3 3-3t3 3v15V25q0-3 3-3t3 3v19c0 9-5 15-12 15" />
        <path d="M23.6 20 24.5 7l2.1 13z" {...fill} opacity=".8" />
        <path d="M29.6 16 31 3l2 13z" {...fill} opacity=".8" />
        <path d="M35.6 17 38 4.5l1.4 12.5z" {...fill} opacity=".8" />
        <path d="M41.8 22 45.5 10.5l-.4 12z" {...fill} opacity=".8" />
      </>
    ),
    desc: "Vinte anos, trabalha numa escola da Presidente Wilson e divide a casa com a mãe e a irmã. No pior dia da vida dele, uma luz sai das suas mãos e algo desperta: força, velocidade, faro de lobo e garras azuladas que se prendem às paredes sem quebrá-las.",
    remark: "“O que me pegou no Lukas é que ele erra de verdade. Bate demais naquele cara logo no começo, se odeia pelo sorriso que deu, e o livro não passa pano. Dá pra acreditar no herói justamente porque ele não nasce pronto.”",
    note: "Ele ainda não escolheu um nome de herói. Lobo Noturno, Lobo da Noite, “cachorro da noite”… E o lobo respondendo “Mestre dos Magos” com “posso ser um lobo, mas entendo sarcasmo” foi a hora que eu ri alto lendo.",
    sign: "Lukas · Animus Lobo",
  },
  {
    name: "Rave",
    kind: "spectral",
    animus: "Animus · Corvo",
    chapter: "Prólogo",
    caption: "a pena",
    emblem: (
      <>
        <path d="M14 54 48 12" />
        <path d="M48 12c8 12-2 32-24 34-2-14 8-28 24-34z" />
        <path d="M38 22l6 4M33 28l7 5M28 34l7 5" />
      </>
    ),
    desc: "Asas azuis translúcidas e uma máscara preta com dois círculos brancos no lugar dos olhos. Chega à história fazendo justiça com as próprias mãos e ameaça matar o Lukas na primeira conversa.",
    remark: "“A Rave tem o arco que mais me surpreendeu. Começa como ameaça e vai baixando a guarda aos poucos, sem perder o jeito seco. A cena dela levando o Lukas acima das nuvens pra ver a lua é a mais bonita do livro.”",
    note: "Os apelidos que os dois trocam são um capítulo à parte: Mulher Penosa, Garota Urubu, garota periquito, e ela devolvendo com “cachorro da noite”. E a frase da mãe dela, “seja o brilho de esperança num mundo que tá tão doente de amor”, ficou comigo.",
    sign: "Rave · Animus Corvo",
  },
  {
    name: "Raíssa",
    kind: "lamp",
    animus: "Sem Animus",
    chapter: "Capítulo 1",
    caption: "o píer ao entardecer",
    emblem: (
      <>
        <path d="M8 40h48" />
        <path d="M20 40a12 12 0 0 1 24 0" />
        <path d="M32 20v4M18 26l3 3M46 26l-3 3" />
        <path d="M12 48q4-3 8 0t8 0 8 0 8 0 8 0 8 0" />
        <path d="M18 55q4-3 8 0t8 0 8 0 8 0" />
      </>
    ),
    desc: "Amiga de longa data, depois namorada. Escolhe as palavras com cuidado, liga os pontos antes de qualquer um e não aceita meia verdade.",
    remark: "“Gostei que a Raíssa nunca vira só ‘a namorada do herói’. Ela percebe tudo sozinha, cobra sinceridade e não aceita ser deixada de fora. É a pessoa mais adulta daquela turma.”",
    note: "“A dor não some de uma hora pra outra, mas você não precisa carregá-la sozinho.” Ela diz isso no capítulo 2, e o resto do livro passa provando que ela tinha razão.",
    sign: "Raíssa · Sem Animus",
  },
  {
    name: "Kato",
    kind: "lamp",
    animus: "Sem Animus",
    chapter: "Capítulo 1",
    caption: "o videogame",
    emblem: (
      <>
        <path d="M18 24h28a10 10 0 0 1 10 10v4a8 8 0 0 1-14 5l-4-4H26l-4 4a8 8 0 0 1-14-5v-4a10 10 0 0 1 10-10z" />
        <path d="M20 29v8M16 33h8" />
        <circle cx="42" cy="30" r="1.6" />
        <circle cx="47" cy="35" r="1.6" />
      </>
    ),
    desc: "O melhor amigo. Fala alto, acha o amor da vida dele uma vez por semana e chama o Lukas de cagão com todo o carinho do mundo.",
    remark: "“O Kato é o amigo que todo mundo tem ou queria ter. Zoa o Lukas o tempo todo e mesmo assim é o primeiro a aparecer quando ele precisa. O ‘eu nunca’ do churrasco foi o capítulo em que eu mais ri.”",
    note: "Ele empurra o Lukas pra cima da Raíssa o livro inteiro, sempre aos gritos de “cagão”. Por trás da bagunça tem um coração bem mole, e o livro sabe a hora certa de mostrar isso.",
    sign: "Kato · Melhor amigo",
  },
  {
    name: "Edviges",
    kind: "lunar",
    animus: "Animus · Coruja",
    chapter: "Capítulo 10",
    caption: "a lua",
    emblem: (
      <>
        <path d="M38 10a22 22 0 1 0 16 34 18 18 0 1 1-16-34z" />
        <path d="M50 14v4M48 16h4M14 18v3M12.5 19.5h3" />
      </>
    ),
    desc: "Gêmea do Root. Asas brancas, cor de luar. Fala baixo, luta com método e achou no depósito do avô o caderno de couro sobre o Esquecido.",
    remark: "“A Edviges luta calma do lado da Rave, que luta com raiva, e as duas se encaixam. Quando o fragmento chama a calma dela de inútil, ela responde: ‘Serenidade ajuda a acertar melhor. Quer ver?’ Que resposta.”",
    note: "Só no capítulo 18 a gente descobre o que ela enfrentou antes de despertar. Isso mudou como eu leio a calma dela: é de quem já esteve perto demais do fim e decidiu não deixar o medo mandar.",
    sign: "Edviges · Animus Coruja",
  },
  {
    name: "Root",
    alias: "Marcos",
    kind: "lunar",
    animus: "Animus · Coruja",
    chapter: "Capítulo 10",
    caption: "o escudo",
    emblem: (
      <>
        <path d="M32 8l18 7v15c0 12-8 21-18 26-10-5-18-14-18-26V15z" />
        <path d="M32 15l11 4.5V30c0 8-5 14-11 17.5" />
      </>
    ),
    desc: "Gêmeo da Edviges. Não voa, mas as asas viram escudo. Esquece de vigiar a retaguarda e sabe quem o Lukas é desde a primeira noite na praia.",
    remark: "“Root é o personagem que eu chamaria pra sair. Debochado, admite que a irmã ficou com o poder melhor, e mesmo assim é ele que segura o soco quando o Lukas cai no fogo.”",
    note: "“Proteger não é virar pedra. É continuar humano mesmo quando dói.” A conversa dele no terraço chegou na hora em que o Lukas mais precisava. E ele achou o Instagram do Lukas sem ninguém saber como.",
    sign: "Root · Animus Coruja",
  },
  {
    name: "Dona Cláudia",
    kind: "lamp",
    animus: "Sem Animus",
    chapter: "Capítulo 1",
    caption: "a marmita de todo dia",
    emblem: (
      <>
        <path d="M24 17c-2-3 2-5 0-8M32 17c-2-3 2-5 0-8M40 17c-2-3 2-5 0-8" opacity=".55" />
        <rect x="10" y="24" width="44" height="7" rx="2" />
        <path d="M27 24v-3h10v3" />
        <path d="M12 31h40v17a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6z" />
        <path d="M10 27.5H6.5M54 27.5h3.5" />
        <path d="M18 40h28" opacity=".4" />
      </>
    ),
    desc: "Mãe do Lukas e da Julie. Monta a marmita que ele esquece, faz suco de maracujá e as perguntas certas na hora do jantar.",
    remark: "“A conversa na cozinha do capítulo 3 sustenta a moral do livro inteiro. ‘Suas emoções sobre isso são válidas. O que você faz a partir delas, não.’ Nenhuma mãe de super-herói tinha me dito isso antes.”",
    note: "No fim ela se arruma pra um encontro, nervosa, e meio que pede a bênção do filho sem pedir. Uma cena pequena e muito verdadeira. Ela também merecia recomeçar.",
    sign: "Dona Cláudia · Sem Animus",
  },
  {
    name: "Julie",
    kind: "lamp",
    animus: "Sem Animus",
    chapter: "Capítulo 1",
    caption: "o desenho dos heróis da TV",
    emblem: (
      <>
        <path d="M9 10l46-3 2 48-46 3z" opacity=".5" />
        <circle cx="23" cy="26" r="4.5" />
        <path d="M19.5 23.5l.5-5 3 3M26.5 23.5l-.5-5-3 3" />
        <path d="M23 30.5v12M23 34l-5 4M23 34l5 4M23 42.5l-4 6M23 42.5l4 6" />
        <circle cx="42" cy="26" r="4" />
        <path d="M42 30v12M42 34l-4 4M42 34l4 4M42 42l-3 6M42 42l3 6" />
        <path d="M42 33c6-6 12-4 11 4-3-2-7-2-11-1M42 33c-6-6-12-4-11 4 3-2 7-2 11-1" opacity=".7" />
      </>
    ),
    desc: "Oito anos, cabelo enroladinho, assiste Globo Rural às seis e meia da manhã porque “tem boi”. Desenha os heróis da TV sem saber quem está atrás de uma das máscaras.",
    remark: "“A Julie é a criança mais bem escrita que eu li em muito tempo. Cobra cem reais por um chá imaginário e, no último capítulo, pergunta se vai esquecer a voz do pai. Rir e engasgar com a mesma personagem não é fácil de fazer.”",
    note: "O desenho dela, um encapuzado com orelhinhas de lobo do lado de umas asas azuis, me derreteu. Ela torce pelo irmão sem saber que é ele.",
    sign: "Julie · Sem Animus",
  },
  {
    name: "O avô",
    kind: "lamp",
    animus: "Em memória",
    chapter: "Capítulo 1",
    caption: "o porta-retrato",
    emblem: (
      <>
        <rect x="16" y="10" width="32" height="38" rx="1" />
        <rect x="21" y="15" width="22" height="28" />
        <path d="M31 15l4 8-3 5 4 6-2 9" />
        <path d="M26 48l-5 8M38 48l5 8" />
      </>
    ),
    desc: "Assiste Mazzaropi no sofá e chama o neto de “fi da mãe”. Sai cedo da história, mas o livro inteiro continua falando com ele.",
    remark: "“Ele aparece em poucas páginas e mesmo assim é a voz que o Lukas procura até o fim. ‘A gente faz o que pode. E às vezes isso tem que bastar.’ Essa frase volta no último capítulo e fecha o ciclo direitinho.”",
    note: "“Se eu consegui conquistar sua avó, você consegue segurar essa barra.” Todo mundo devia ter um avô assim. O porta-retrato rachando bem em cima do rosto do Lukas, no capítulo 16, foi um golpe.",
    sign: "O avô · Em memória",
  },
];
