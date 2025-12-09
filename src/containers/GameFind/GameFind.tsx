import {useState} from "react";
import type {ICell} from "../../types";
import {createBoard} from "../../utils.tsx";
import Attempts from "../../components/DeskWithSquares/Attempts/Attempts.tsx";
import Button from "../../components/UI/Button/Button.tsx";
import DeskWithSquares from "../../components/DeskWithSquares/DeskWithSquares.tsx";


const GameFind = () => {
    const [board, setBoard] = useState<ICell[]>(() => createBoard());
    const [attempts, setAttempts] = useState<number>(0);
    const [gameOver, setGameOver] = useState<boolean>(false);

    const handleSquareClick = (index: number) => {
        if (gameOver) return;
        const cell = board[index];
        if (!cell.hidden) return;

        setBoard(prev => {
            const newBoard = [...prev];
            newBoard[index] = { ...cell, hidden: false };
            return newBoard;
        });

        setAttempts(a => a + 1);

        if (cell.hasItem) {
            setGameOver(true);
        }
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
                <Attempts count={attempts}/>
                <Button text='Новая доска' onClick={handleNewBoard}/>
                <DeskWithSquares board={board} onSquareClick={handleSquareClick} />
                {gameOver && <p>Вы нашли элемент (😈) за {attempts} попыток! Нажмите "Новая доска", чтобы сыграть снова.</p>}
            </div>
        </>
    )};


export default GameFind;