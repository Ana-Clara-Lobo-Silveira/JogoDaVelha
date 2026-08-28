import Square from '../Square/Square';
import styles from './Board.module.css';

// A função recebe como parâmetros um Booleano que indica se o jogador atual é o 'X', um array contendo os elementos squares e seusnrespectivos valores e uma função callback fornecida pelo Game.
function Board({ xIsNext, squares, onPlay }) {

    // Função de regras de negócio, caso haja um vencedor ou a casa já esteja preenchida, o sistema não permite que o jogador ative o espaço.
    function handleClick(index) {
        if (calculateWinner(squares) || squares[index]) {
            return;
        }

        // O slice mantém a imutabilidade (necessário para a criação de um histórico, detecção de mudanças e prevenção de erros) criando uma nova cópia do array
        const nextSquares = squares.slice();

        // Alterna o símbolo com base no turno, par ou ímpar
        nextSquares[index] = xIsNext ? 'X' : 'O';

        // Notifica o componente pai sobre o novo tabuleiro
        onPlay(nextSquares);
    }
    // Verifica o estado atual para exibir no topo do tabuleiro com base na função de verificação criada
    const winner = calculateWinner(squares);
    const isDraw = checkDraw(squares);
    const status = winner ? `Vencedor: ${winner}`: isDraw ? 'Empate! Ninguém venceu.' :`Próximo jogador: ${xIsNext ? 'X' : 'O'}`;
    
    return (
        // Valores que preencherão as props da função Square e irão renderizar o tabuleiro definitivo.
        <section className={styles.board}>
            <div className={styles.board__status}>{status}</div>

            <div className={styles.board__row}>
                <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
                <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
                <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
            </div>

            <div className={styles.board__row}>
                <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
                <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
                <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
            </div>

            <div className={styles.board__row}>
                <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
                <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
                <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
            </div>
        </section>
    );
}

// Verifica se o tabuleiro cumpre algum dos requisitos para que haja uma vitória, ou seja, verifica se uma fileira vertical, orizontal ou diagonal foi preeenchida por um mesmo símbolo.

function calculateWinner(squares) {
    const lines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    for (let index = 0; index < lines.length; index++) {
        const [a, b, c] = lines[index];
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a];
        }
    }
    return null;
}
// Função que verifica se todas as casas estão preenchidas, porém não há um vencedor ainda. Ou seja, a função valida um empate.
function checkDraw(squares) {
  const hasWinner = calculateWinner(squares);
  const isBoardFull = squares.every((square) => square !== null);
  
  return !hasWinner && isBoardFull;
}
export default Board;