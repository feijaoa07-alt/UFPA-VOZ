import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Quem somos – UFPA Voz",
  description: "Somos estudantes da UFPA e criamos este espaço para ouvir a voz dos alunos do campus Guamá.",
};

export default function Sobre() {
  return (
    <article className="sobre">
      <h1>Quem somos</h1>
      <p className="destaque">
        Somos discentes da Universidade Federal do Pará (UFPA) e acreditamos que quem vive o campus todos os dias é quem melhor sabe o que precisa melhorar.
      </p>

      <h2>Por que criamos este espaço</h2>
      <p>
        Decidimos criar este blog para escutar a voz dos estudantes do campus Guamá. Aqui, cada aluno pode relatar um problema, sugerir uma melhoria ou elogiar o que funciona bem, e ver quantos colegas vivem a mesma situação. Nosso objetivo é reunir essas experiências em um só lugar, para que as demandas dos estudantes fiquem organizadas, visíveis e mais fáceis de levar a quem pode resolvê-las.
      </p>

      <h2>Como funciona</h2>
      <ol>
        <li>Qualquer estudante publica um relato, uma sugestão ou um elogio, sem precisar se identificar.</li>
        <li>Nossa equipe revisa cada envio antes de publicar, para evitar ofensas e citações de pessoas.</li>
        <li>Os colegas apoiam os relatos com o botão “Isso também acontece comigo”, mostrando o que mais afeta o campus.</li>
        <li>Acompanhamos o andamento de cada caso e registramos quando ele é encaminhado ou resolvido.</li>
      </ol>

      <h2>Nossos princípios</h2>
      <ul>
        <li><strong>Respeito:</strong> falamos de serviços e estruturas, e não de pessoas.</li>
        <li><strong>Propostas:</strong> apontar o problema é importante, e sugerir soluções é ainda melhor.</li>
        <li><strong>Privacidade:</strong> você não precisa dizer quem é para participar.</li>
        <li><strong>Transparência:</strong> mostramos quais casos foram encaminhados e quais foram resolvidos.</li>
      </ul>

      <h2>Aviso importante</h2>
      <p className="aviso">
        Este é um projeto independente, criado por estudantes. Não temos vínculo oficial com a UFPA nem falamos em nome da instituição. Os relatos são opiniões e experiências de quem os enviou.
      </p>

      <h2>Participe</h2>
<p>
  Quer ajudar ou sugerir uma melhoria? Envie pelo formulário do site, escolhendo o tipo “Sugestão”.
</p>

      <p><Link href="/novo" className="botao">Publicar relato</Link></p>
    </article>
  );
}
