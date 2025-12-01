import React from 'react';
import type {ICell} from "../../types";
import Square from "./Squares/Squares.tsx";
import './DeskWithSquares.css'

interface Props {
    board: ICell[];
    onSquareClick: (index: number) => void;
}

const DeskWithSquares: React.FC<Props> = ({ board, onSquareClick }) => {
    return (
        <div className="desk-with-squares">
            {board.map((cell, index) => (
                <Square
                    key={index}
                    hasItem={cell.hasItem}
                    hidden={cell.hidden}
                    onClick={() => onSquareClick(index)}
                />
            ))}
        </div>
    );
};

export default DeskWithSquares;