import { useState} from 'react';
import Board from '../Board/Board';
import styles from './Game.module.css';

function Game() {
    const [Dark, setDark] = useState(false);
    // Descobre a jogada atual e pega o tabuleiro referente
    const [history, setHistory] = useState([Array(9).fill(null)]);

    // Estado que indica a jogada que o usuário está visualizando
    const [currentMove, setCurrentMove] = useState(0);

    // O jogador 'X' joga nos turnos pares (0, 2, 4...)
    const xIsNext = currentMove % 2 === 0;

    // Recupera o estado das casas no turno atual
    const currentSquares = history[currentMove];
    function aTheme(){setDark(!Dark)};

    // Adiciona a nova jogada ao histórico e atualiza a exibição
    function handlePlay(nextSquares) {
        const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
        setHistory(nextHistory);
        setCurrentMove(nextHistory.length - 1);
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