
import './App.css'
import type {ICell} from "./types";
import {useState} from "react";
import DeskWithSquares from "./components/DeskWithSquares/DeskWithSquares.tsx";

const createBoard = (size: number = 36): ICell[] => {
    const itemIndex = Math.floor(Math.random() * size);
    const board: ICell[] = [];

    for (let i = 0; i < size; i++) {
        board.push({
            hasItem: i === itemIndex,
            hidden: true,
        });
    }

    return board;
};

const App = () => {
    const [board, setBoard] = useState<ICell[]>(() => createBoard());
    const [attempts, setAttempts] = useState<number>(0);
    const [gameOver, setGameOver] = useState<boolean>(false);

    const handleSquareClick = (index: number) => {
        if (gameOver) return;
        setBoard((prev) => {
            const newBoard = [...prev];
            if (!newBoard[index].hidden) return prev;
            newBoard[index].hidden = false;

            if (newBoard[index].hasItem) {
                setGameOver(true);
            }
            return newBoard;
        });
        setAttempts((prev) => prev + 1);
    };

    const handleNewBoard = () => {
        setBoard(createBoard(36));
        setAttempts(0);
        setGameOver(false);
    };
    return(
    <>
        <div style={{ padding: "20px" }}>
            <h1>Найди (😈)</h1>
            <p>Попытки: {attempts}</p>
            <button onClick={handleNewBoard} style={{ marginBottom: "10px" }}>
                Новая доска
            </button>
            <DeskWithSquares board={board} onSquareClick={handleSquareClick} />
            {gameOver && <p>Вы нашли элемент (😈) за {attempts} попыток! Нажмите "Новая доска", чтобы сыграть снова.</p>}
        </div>
    </>
)};

export default App
