import React from 'react';

import { ChangelogLink, HomeLink, PostscriptOn, SupportEmail, WrittenOn } from '../LetterParts';

// Brazilian Portuguese, translated from the Korean original (ko.tsx). The features have the extension's own names.
export default function Body() {
  return (
    <>
      <p>Olá, eu sou o Jerry, criador do Firexport.</p>

      <p>
        Lancei o Firexport pela primeira vez em julho de 2024. O começo não teve nada de grandioso. Usando o Console do
        Firebase, senti na pele um incômodo, tive uma ideia de repente e, com a ajuda da IA, transformei essa ideia no
        Firexport num piscar de olhos. Foi mais um impulso do que um plano.
      </p>

      <p>
        Mas, depois de lançar, percebi que não era só eu que me incomodava. Vendo as pessoas instalarem, pagarem e me
        mandarem e-mails, entendi que o Firexport tinha resolvido um problema bem específico que as pessoas realmente
        queriam ver resolvido.
      </p>

      <p>
        Para ser sincero, depois disso as coisas ficaram um pouco diferentes. Criar o Firexport no começo foi muito
        divertido, mas, com o tempo, a vontade de mudar alguma coisa diminuiu e o peso de fazer mudanças aumentou. Eu
        não tinha certeza se conseguiria implementar o que queria, nem se funcionaria direito se conseguisse, e, à
        medida que o trabalho na empresa apertava, fui tendo cada vez menos tempo para olhar para o Firexport. Assim,
        por um ou dois anos, o Firexport ficou no modo “está funcionando, então não mexe”.
      </p>

      <p>
        O que mudou isso foi a IA. Com a IA evoluindo rápido, o peso de criar e corrigir coisas diminuiu visivelmente,
        e com isso reencontrei o prazer de desenvolver o Firexport. E veio mais uma mudança boa que eu não esperava:
        com menos energia gasta na implementação, sobrou espaço para pensar no que construir. Consegui dar um passo
        atrás e olhar de forma mais ampla, pensar de forma mais objetiva sobre o que as pessoas realmente querem e
        testar ideias em pequenos experimentos.
      </p>

      <p>
        Este texto é o resultado dessa reflexão. Antes de lançar mais recursos, eu quis primeiro explicar por escrito
        para onde estou indo.
      </p>

      <p>
        <strong>
          O Firexport vai deixar de ser “uma extensão que exporta” para se tornar “uma extensão que preenche as lacunas
          que o Console do Firebase deixa”.
        </strong>
      </p>

      <p>
        Na verdade, essa mudança já começou. Nas últimas semanas, adicionei discretamente recursos como o Medidor de
        leituras, que conta as leituras que o console faz enquanto você navega pelo Firestore; Consultas rápidas, que
        executa em um ou dois cliques uma ordenação ou um filtro que você usa muito; e um criador de consultas para
        bancos de dados Enterprise, que só têm um editor de código. Todos são coisas que, usando o console, me fizeram
        pensar “por que isso não existe?”. E ainda há muito mais que não lancei. Pode esperar.
      </p>

      <p>
        O destino que imagino para o Firexport é “The missing toolkit for Firebase console”. Antigamente havia apps de
        desktop que substituíam o console por completo para suprir o que faltava nele. Talvez o Firexport acabe
        ocupando um lugar parecido. A diferença é que você não precisa sair do console: ele fica dentro do console que
        você já usa, como uma extensão do Chrome.
      </p>

      <p>
        Se quiser saber o que há de novo, por enquanto confira primeiro as <ChangelogLink>Novidades</ChangelogLink>.
        Ainda não pretendo colocar isso na página inicial. Acho melhor deixar você experimentar por conta própria, aos
        poucos, do que planejar tudo perfeitamente e lançar de uma vez. Vou seguir na direção que defini e, quando as
        coisas tomarem forma, vou lançar uma versão oficial e renovar a página inicial junto.
      </p>

      <p>
        Os preços também vão mudar. Provavelmente o pagamento único de hoje vai virar um modelo de assinatura. Assim que
        estiver decidido, aviso nas Novidades. Uma coisa eu já posso prometer:{' '}
        <strong>
          quem já comprou a licença Vitalícia vai continuar usando o Firexport para sempre, mesmo depois da mudança de
          preços, com todos os recursos que forem adicionados daqui para frente.
        </strong>
      </p>

      <p>
        Hoje em dia, criar o Firexport voltou a ser divertido como no começo. Espero que essa alegria chegue também a
        você. Se algo incomodar enquanto você usa, ou se você pensar “queria que o console tivesse isso”, me escreva
        quando quiser em <SupportEmail />. Cada um desses e-mails é a maior pista que tenho para decidir o caminho do
        Firexport.
      </p>

      <p>Obrigado.</p>

      <p>
        Jerry
        <br />
        <WrittenOn />
      </p>

      <hr />

      <p>
        <strong>
          P.S. (<PostscriptOn />)
        </strong>{' '}
        Tudo o que esta carta prometia aconteceu. O Firexport virou as ferramentas que faltavam no console e, como
        prometi, a <HomeLink>página inicial</HomeLink> ganhou cara nova. Os preços ficaram assim: a licença Vitalícia
        para uso pessoal e um plano mensal para equipes (em breve). Quem comprou a licença Vitalícia continua com todos
        os recursos. Deixo esta carta aqui como registro de onde tudo começou.
      </p>
    </>
  );
}
