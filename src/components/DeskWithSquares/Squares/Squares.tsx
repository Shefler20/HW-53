import type {ICell} from "../../../types";

interface Props extends ICell {
    onClick: () => void;
}

const Square: React.FC<Props> = ({ hasItem, hidden, onClick }) => {
    const containerStyle = {
        width: "50px",
        height: "50px",
        border: "1px solid black",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        cursor: "pointer",
        backgroundColor: hidden ? "#ccc" : "#fff",
    }

    return (
        <div
            onClick={onClick}
            style={containerStyle}
        >
            {!hidden ? (hasItem ? "😈" : null) : null}
        </div>
    );
};

export default Square;