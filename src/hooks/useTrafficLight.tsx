import { useEffect, useState } from "react";

const colors = {
    red: 'bg-red-500 animate-pulse',
    yellow: 'bg-yellow-500 animate-pulse',
    green: 'bg-green-500 animate-pulse',
}
type TrafficLightColor = keyof typeof colors;

export const useTrafficLight = () => {

    const [ligth, setLight] = useState<TrafficLightColor>('red');
    const [countDown, setCountDown] = useState(5);


    useEffect(() => {

        if (countDown === 0) return

        const intervalId = setInterval(() => {
            setCountDown(prev => prev - 1)
        }, 1000);

        return () => {
            clearInterval(intervalId);
        }

    }, [countDown])

    useEffect(() => {

        if (countDown > 0) return;
        setCountDown(5);
        if (ligth === 'red') {
            setLight('green');
            return;
        }
        if (ligth === 'yellow') {
            setLight('red');
            return;
        }
        if (ligth === 'green') {
            setLight('yellow');
            return;
        }
    }, [countDown, ligth]);

    return {
        colors, ligth, countDown,

        redLight: ligth === 'green' ? colors[ligth] : 'bg-gray-500',
        yellowLight: ligth === 'red' ? colors[ligth] : 'bg-gray-500',
        greenLight: ligth === 'yellow' ? colors[ligth] : 'bg-gray-500',
        percentage: (countDown / 5) * 100,

    }
}