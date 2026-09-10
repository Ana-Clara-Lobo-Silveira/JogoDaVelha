import Square from '../Square/Square';
import  calculateWinner  from '../../utils/calculateWinner';
import styles from './Board.module.css';

// A função recebe como parâmetros um Booleano que indica se o jogador atual é o 'X', um array contendo os elementos squares e seusnrespectivos valores e uma função callback fornecida pelo Game.
function Board({ xIsNext, squares, onPlay }) {

    // Função de regras de negócio, caso haja um vencedor ou a casa já esteja preenchida, o sistema não permite que o jogador ative o espaço.
    function handleClick(index) {

        // O slice mantém a imutabilidade (necessário para a criação de um histórico, detecção de mudanças e prevenção de erros) criando uma nova cópia do array
        const nextSquares = squares.slice();

        // Alterna o símbolo com base no turno, par ou ímpar
        nextSquares[index] = xIsNext ? 'X' : 'O';

        // Notifica o componente pai sobre o novo tabuleiro
        onPlay(nextSquares);
    }

    return (
        // Valores que preencherão as props da função Square e irão renderizar o tabuleiro definitivo.
        <section className={styles.board}>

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


export default Board;