import { useState , useEffect} from 'react';
import Swal from 'sweetalert2';
import  calculateWinner  from '../../utils/calculateWinner';
import Board from '../Board/Board';
import styles from './Game.module.css';

function Game() {
    const [Dark, setDark] = useState(false);
    // Descobre a jogada atual e pega o tabuleiro referente
    const [history, setHistory] = useState([Array(9).fill(null)]);

    // Estado que indica a jogada que o usuário está visualizando
    const [currentMove, setCurrentMove] = useState(0);

    //Estado do Placar (integrado no Game)
    const [scores, setScores] = useState({ X: 0, O: 0 });

    // O jogador 'X' joga nos turnos pares (0, 2, 4...)
    const xIsNext = currentMove % 2 === 0;

    // Recupera o estado das casas no turno atual
    const currentSquares = history[currentMove];
    useEffect(() => {
    Swal.fire({
      title: 'Bem-vindo ao Jogo da Velha!',
      text: 'O campeão do jogo será o primeiro a atingir 3 vitórias.',
      icon: 'info',
      confirmButtonColor: '#150050'
    });
  }, []);
    function aTheme(){setDark(!Dark)};

    // Adiciona a nova jogada ao histórico e atualiza a exibição
    function handlePlay(nextSquares) {
        const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
        setHistory(nextHistory);
        setCurrentMove(nextHistory.length - 1);

        function resetBoard() {
        setHistory([Array(9).fill(null)]);
        setCurrentMove(0);
        }
        const winner = calculateWinner(nextSquares);
        if (winner) {
            const newScore = scores[winner] + 1;
            setScores({ ...scores, [winner]: newScore });

            // Checa se atingiu o limite da série (3 vitórias)
            if (newScore === 3) {
                Swal.fire({
                    title: '🎉 CAMPEÃO DA SÉRIE!',
                    text: `O Jogador ${winner} venceu a série com 3 vitórias!`,
                    confirmButtonColor: '#150050'
                }).then(() => {
      resetBoard();
      setScores({ X: 0, O: 0 }); 
    }); 
            } else {
                Swal.fire({
                    title: 'Vitória na Rodada!',
                    text: `O Jogador ${winner} ganhou esta partida!`,
                    timer: 5000
                }).then(() => {
    resetBoard(); 
  });
            }
        } else if (!nextSquares.includes(null)) {
            // Se todas as casas foram preenchidas e não há vencedor -> Empate
            Swal.fire({
                title: 'Empate!',
                text: 'Deu velha! Ninguém pontuou nesta rodada.',
                timer: 5000
            }).then(() => {
    resetBoard(); 
  });
        }
    }
    

    // Altera o turno exibido quando o usuário clica no histórico
    function jumpTo(nextMove) {
        setCurrentMove(nextMove);
    }

    // Gera os botões da lista de histórico do jogo
    const moves = history.map((squares, move) => {
        const description = move > 0
            ? `Ir para a jogada ${move}`
            : 'Reiniciar';

        //Retorna o item da lista para montar o array base para os botôes de histórico.
        return (
            <li key={move}>
                <button onClick={() => jumpTo(move)}>{description}</button>
            </li>
        );
    });

    //Retorna o componente completo.
return ( 

  <div>
    <div className={`${styles.game} ${Dark ? styles.dark : styles.light}`} >
       
      <div className={styles.game__content}> 
        
        <div className={styles.game__board}>
          <div className={styles.status}>
          <span>Jogador X: <strong>{scores.X}</strong></span>
          <span>VS</span>
          <span>Jogador O: <strong>{scores.O}</strong></span>
        </div>
          <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
        </div>

        <div className={styles.game__info}>
        <button onClick={aTheme}> {Dark ? 'Tema Claro' : 'Tema Escuro'}</button>
          <h2>Histórico</h2>
          <ol>{moves}</ol>
        </div>

      </div>
    </div></div>

  );
}

export default Game