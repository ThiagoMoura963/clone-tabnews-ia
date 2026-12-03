import Card from "./card";
import { characters } from "./characters";

const BOOK_URL = "https://www.wattpad.com/story/390928454-animus-despertados";

const ReadLink = () => (
  <a className="read-link" href={BOOK_URL} target="_blank" rel="noopener noreferrer">
    Ler no Wattpad <span aria-hidden="true">→</span>
  </a>
);

const Ornament = () => (
  <svg className="ornament" viewBox="0 0 56 12" fill="currentColor" aria-hidden="true">
    <path d="M8 6 11 3l3 3-3 3z" />
    <path d="M25 6l3-4 3 4-3 4z" />
    <path d="M42 6l3-3 3 3-3 3z" />
  </svg>
);

export default function Home() {
  return (
    <>
      <header className="hero">
        <div className="wrap">
          <p className="eyebrow">Mural de Conhecimento</p>
          <h1 className="title" aria-label="Animus">
            {[..."ANIMUS"].map((letter, i) => (
              <span key={i} style={{ "--i": i }} aria-hidden="true">
                {letter}
              </span>
            ))}
          </h1>
          <p className="part">Despertados · Parte 1</p>
          <div className="line" aria-hidden="true" />
          <p className="subtitle">
            Almas antigas despertam no pior dia de cada um. O resto da vida é decidir o que fazer com a força que ficou.
          </p>
          <div className="synopsis">
            <p className="eyebrow">Sinopse</p>
            <p>
              Lukas tem vinte anos, trabalha numa escola de São Vicente e tenta ajudar a mãe a pagar as contas. Na noite
              em que perde o avô, uma luz sai das mãos dele e algo desperta: a alma de um lobo, herança de uma das doze
              famílias que, muito tempo atrás, fizeram um pacto com espíritos animais.
            </p>
            <p>
              Agora ele salta entre prédios, escuta o que ninguém escuta e precisa decidir que tipo de pessoa quer ser
              com essa força. Ele não é o único. Uma garota de asas azuis já caça criminosos pela cidade, do jeito dela.
              E algo muito antigo, chamado o Esquecido, percebeu que os despertados voltaram.
            </p>
          </div>
          <ReadLink />
          <p className="place">São Vicente · Santos · Baixada Santista</p>
        </div>
      </header>

      <main>
        <section className="cast" aria-labelledby="cast-title">
          <div className="wrap">
            <div className="cast-head">
              <div>
                <p className="eyebrow">Índice de personagens</p>
                <h2 id="cast-title">Quem desperta, e quem segura a mão de quem despertou</h2>
              </div>
              <p className="hint">Clique em um cartão para virar a página e ler a nota de margem.</p>
            </div>
            <div className="grid">
              {characters.map((character, i) => (
                <Card key={character.name} character={character} index={i} />
              ))}
            </div>
          </div>
        </section>

        <section className="epigraph" aria-label="Epígrafe">
          <div className="wrap">
            <figure className="reveal">
              <Ornament />
              <blockquote>
                <p>“Alguns Animus serão verdadeiramente malignos, podres até o coração. Outros… apenas estão sofrendo.”</p>
              </blockquote>
              <figcaption>O lobo, na última visita ao sonho do Lukas · Capítulo 4</figcaption>
            </figure>
          </div>
        </section>
      </main>

      <footer className="closing" aria-labelledby="closing-title">
        <div className="wrap">
          <div className="closing-body reveal">
            <p className="eyebrow">Fim da Parte 1</p>
            <h2 id="closing-title">E agora você vai querer saber o resto.</h2>
            <p className="prose lede">
              Uma moça cai do oitavo andar e levanta sem um arranhão. Um rapaz perde o avô e acorda com garras. Doze
              famílias fizeram um pacto com espíritos animais muito tempo atrás, e até aqui só conhecemos três: o lobo, o
              corvo e a coruja. As outras nove estão em algum lugar, e o Esquecido também está procurando por elas.
            </p>
            <p className="prose">
              Tem um vigilante que ainda não escolheu nome de herói, uma garota que voa e não confia em ninguém, e uma
              cidade dividida entre aplaudir e ter medo deles. E, numa noite qualquer, um lobo aparece em sonho e diz uma
              frase que muda tudo:
            </p>
            <p className="whisper">“Eu sou seu Animus.”</p>
            <p className="call">Começa numa sexta-feira qualquer, em São Vicente. Não fica assim por muito tempo.</p>
            <div className="dedication">
              <Ornament />
              <p>A Parte 1 de Animus tem um prólogo e vinte capítulos. Vale começar hoje.</p>
              <ReadLink />
              <p className="sign">Um leitor</p>
            </div>
          </div>
        </div>
        <p className="colophon wrap">Mural de Conhecimento · uma homenagem a Animus: Despertados</p>
      </footer>
    </>
  );
}
