import type {ICell} from "./types";

 export const createBoard = (size: number = 36): ICell[] => {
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