type ButtonProps ={
    text: string;
   eventonClick: () => void;
};

function Button({text, eventonClick}: ButtonProps) {
    return (
        <>
        <button onClick={eventonClick}>{text}</button>
        </>
    );
}

export default Button