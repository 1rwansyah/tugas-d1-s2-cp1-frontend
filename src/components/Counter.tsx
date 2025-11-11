type CounterProps ={
    text: number;
}

function Counter({text}: CounterProps){
    return <p>Nilai Counter : {text}</p>;
}

// named export
type Counterprofile = {
    text: string;
}
export function Counterprofile({text}: Counterprofile){
    return (
    <>
    <hr/>
    <p>{text}</p>
    </>
    );
}

// default export
export default Counter;