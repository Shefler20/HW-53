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
        setBoard((prev) => {
            const newBoard = [...prev];
            if (!newBoard[index].hidden) return prev;
            newBoard[index].hidden = false;

            setAttempts((prev) => prev + 1);

            if (newBoard[index].hasItem) {
                setGameOver(true);
            }
            return newBoard;
        });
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