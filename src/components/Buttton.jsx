import { useState } from 'react';

const Button = () => {
    const [buttonText, setButtonText] = useState("click me 😀");
    const [count, setCount] = useState(0);

    const handleClickS = (e) => {
        setButtonText("OUCH!😒");
        setTimeout(() => setButtonText("click me 😀"), 3000);
    };

    const handleClick = (name) => {
        if (count < 3) {
            setCount(count + 1);
            console.log(`${name} you clicked me ${count + 1} time/s`);
        } else {
            console.log(`${name} stop clicking me!😠`);
        }
    };

    return (
        <button 
            onClick={() => handleClick("Bro")} 
            onDoubleClick={handleClickS}
        > 
            {buttonText}
        </button>
    );
}

export default Button;