import { useState } from 'react';
import Board from '../Board/Board';
import styles from './Game.module.css';

function Game() {
    // Descobre a jogada atual e pega o tabuleiro referente
    const [history, setHistory] = useState([Array(9).fill(null)]);

    // Estado que indica a jogada que o usuário está visualizando
    const [currentMove, setCurrentMove] = useState(0);

    // O jogador 'X' joga nos turnos pares (0, 2, 4...)
    const xIsNext = currentMove % 2 === 0;

    // Recupera o estado das casas no turno atual
    const currentSquares = history[currentMove];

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
            ? `Ir para a jogada #${move}`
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
    <div className="container my-4">
      <div className="row g-4 justify-content-center align-items-start">
        {/* Em telas pequenas ocupa 12 colunas, em médias (md) ocupa 6 */}
        <div className="col-12 col-md-6 d-flex flex-column align-items-center">
          {/* PROPS ENVIADAS PARA O BOARD */}
          <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
        </div>
        
        <div className="col-12 col-md-4">
          <aside className={`p-3 rounded border ${styles.game__info}`}>
            <h2 className="h5 mb-3">Histórico de Jogadas</h2>
            <ol className="list-unstyled d-flex flex-column gap-2">
              {moves}
            </ol>
          </aside>
        </div>
      </div>
    </div>
  );
}
export default Game