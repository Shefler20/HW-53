import React from "react";

interface Props {
    count: number;
}

const Attempts: React.FC<Props> = ({count}) => {
    return (
        <p>
            Попытки: {count}
        </p>
    );
};

export default Attempts;