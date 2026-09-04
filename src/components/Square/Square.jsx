// Importa os estilos do CSS
import styles from './Square.module.css';

// A função recebe os parâmetros de valor ('X', 'O' ou null) e a função que ele irá executar quando o botão for acionado.
function Square({ value, onSquareClick }) {
    return (
        // A função de callback funciona como um indicador ao componente pai de que ele foi acionado.
        // Botão renderizado na tela, o valor recebido ficará dinâmico como texto desse botão. A função de onClick também foi implementada para que seja possível executar a ação.
        <button className={styles.squares} onClick={onSquareClick}>
            <span>{value}</span>
        </button>
    );
}

// Exportando a função para que seja possível utilizá-la em outros componentes.
export default Square;