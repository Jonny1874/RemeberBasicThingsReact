import React, { useState, useEffect } from "react";
import holaBackground from '../assets/hola.jpg'; 

const DigitalClock = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        document.body.className = 'bg-cover bg-center bg-no-repeat bg-fixed min-h-screen';
        document.body.style.backgroundImage = `url(${holaBackground})`;
        
        return () => {
            document.body.className = '';
            document.body.style.backgroundImage = '';
        };
    }, []);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => {
            clearInterval(intervalId);
        };
    }, []);

    function formatTime() {
        let hours = time.getHours();
        const minutes = time.getMinutes();
        const seconds = time.getSeconds();
        const meridiem = hours >= 12 ? "PM" : "AM"; // ← Corregido

        hours = hours % 12 || 12;

        return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)} ${meridiem}`;
    }

    function padZero(number) {
        return (number < 10 ? "0" : "") + number; // ← Corregido
    }

    return (
        <div className="backdrop-blur-sm w-screen py-10 flex items-center justify-center min-h-screen">
            <div className="text-white text-6xl font-bold font-mono text-center drop-shadow-2xl">
                <span>{formatTime()}</span> {/* ← Corregido */}
            </div>
        </div>
    );
}

export default DigitalClock;