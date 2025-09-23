// Importa o componente CardJogador e um Título simples
import CardJogador from "./components/CardJogador";
import Titulo from "./components/Titulo";

export default function App() {
  const jogadores = [
    {
      id: 1,
      nome: "Marta",
      posicao: "Atacante",
      time: "Orlando Pride",
      avaliacao: 92,
      imagem:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Marta%20Vieira%20da%20Silva%202013.jpg",
    },
    {
      id: 2,
      nome: "Neymar Jr.",
      posicao: "Atacante",
      time: "Al-Hilal",
      avaliacao: 90,
      imagem:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Neymar%20PSG.jpg",
    },
    {
      id: 3,
      nome: "Vinícius Júnior",
      posicao: "Ponta",
      time: "Real Madrid",
      avaliacao: 91,
      imagem:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Vinicius%20Junior%20WC2022.jpg",
    },
    {
      id: 4,
      nome: "Cristiano Ronaldo",
      posicao: "Atacante",
      time: "Al-Nassr",
      avaliacao: 93,
      imagem:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Cristiano%20Ronaldo%202018.jpg",
    },
    {
      id: 5,
      nome: "Lionel Messi",
      posicao: "Atacante",
      time: "Inter Miami",
      avaliacao: 94,
      imagem:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Lionel%20Messi%20in%202018.jpg",
    },
    {
      id: 6,
      nome: "Alexia Putellas",
      posicao: "Meia",
      time: "Barcelona",
      avaliacao: 93,
      imagem:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Alexia%20Putellas%2020181311.jpg",
    },
    {
      id: 7,
      nome: "Erling Haaland",
      posicao: "Atacante",
      time: "Manchester City",
      avaliacao: 92,
      imagem:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Erling%20Haaland%202023%20(cropped).jpg",
    },
    {
      id: 8,
      nome: "Kevin De Bruyne",
      posicao: "Meia",
      time: "Manchester City",
      avaliacao: 91,
      imagem:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Kevin%20De%20Bruyne%20WC2022.jpg",
    },
    {
      id: 9,
      nome: "Mohamed Salah",
      posicao: "Ponta Direita",
      time: "Liverpool",
      avaliacao: 90,
      imagem:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Mohamed%20Salah%202018.jpg",
    },
    {
      id: 10,
      nome: "Kylian Mbappé",
      posicao: "Atacante",
      time: "PSG",
      avaliacao: 93,
      imagem:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Kylian%20Mbapp%C3%A9%202018.jpg",
    },
    {
      id: 11,
      nome: "Casemiro",
      posicao: "Volante",
      time: "Manchester United",
      avaliacao: 88,
      imagem:
        "https://commons.wikimedia.org/wiki/Special:FilePath/Casemiro%202022.jpg",
    },
  ];

  return (
    <main
      style={{
        display: "flex",
        gap: "20px",
        justifyContent: "center",
        marginTop: "50px",
        flexWrap: "wrap",
      }}
    >
      <div style={{ width: "100%" }}>
        <Titulo texto="Lista de Jogadores" />
      </div>

      {jogadores.map((j) => (
        <CardJogador key={j.id} {...j} />
      ))}
    </main>
  );
}
