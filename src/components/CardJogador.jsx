// Importa o arquivo de estilos específico deste componente (classes usadas no JSX abaixo)
import "./CardJogador.css";

// Declaração do componente funcional CardJogador
// Recebe via props: nome, posicao, time, avaliacao e imagem (URL ou import de asset local)
export default function CardJogador({ nome, posicao, time, avaliacao, imagem }) {
  // Início do corpo do componente: tudo que for retornado aqui será renderizado na tela
  return (
    // Elemento raiz do card (semântico e estilizado): agrupa todo o conteúdo do jogador
    <article className="card-jogador">
      
      {/* Cabeçalho do card: normalmente contém imagem/avatar e infos principais */}
      <div className="cj-cabecalho">
        
        {/* Imagem do jogador. 
            - src: caminho/URL da imagem (prop "imagem")
            - alt: texto alternativo para acessibilidade (usa o nome do jogador)
            - className: aplica o estilo definido no CSS (tamanho, borda, etc.) */}
        <img src={imagem} alt={nome} className="cj-imagem" />

        {/* Bloco de informações textuais ao lado da imagem */}
        <div className="cj-info">
          {/* Nome do jogador em destaque (tag <h3> por hierarquia semântica) */}
          <h3 className="cj-nome">{nome}</h3>
          
          {/* Pequena etiqueta com a posição do jogador (ex.: Atacante, Ponta, etc.) */}
          <span className="cj-etiqueta">{posicao}</span>
        </div>
      </div>

      {/* Área de “metadados” do card: informações resumidas como time e avaliação */}
      <div className="cj-meta">
        {/* Mostra o time atual do jogador. 
            <strong> dá ênfase ao rótulo “Time:” */}
        <span><strong>Time:</strong> {time}</span>

        {/* Mostra a avaliação (rating/overall) do jogador */}
        <span><strong>Avaliação:</strong> {avaliacao}</span>
      </div>
    </article>
  );
}
