import { useState, useEffect } from 'react';

export default function Countdown() {
    const [seconds, setSeconds] = useState(30);

    useEffect(() => {
        const id = setInterval(() => {
            setSeconds(s => Math.max(s - 1, 0));
        }, 1000);
        return () => clearInterval(id);
    }, []);

    return (
        <div className="countdown">
            <p> ⏱️ Voting closes in {seconds}s</p>
        </div>
    );
}
