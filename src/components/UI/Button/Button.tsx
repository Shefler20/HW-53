import React from "react";

interface Props {
    type?: 'submit' | 'reset' | 'button';
    text: string;
    className?: string;
    style?: React.CSSProperties;
    onClick?: React.MouseEventHandler;
}

const Button: React.FC<Props> = ({type='button', text, className, style, onClick}) => {
    return (
        <button className={className} type={type} style={style} onClick={onClick}>
            {text}
        </button>
    );
};

export default Button;