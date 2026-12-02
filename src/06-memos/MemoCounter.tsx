import useCounter from '@/hooks/useCounter'
import React, { useMemo } from 'react'

const heavyStuff = (iterationNumber: number) => {
    console.time('Heavy Stuff Stared');

    for (let index = 0; index < iterationNumber; index++) {
        console.log('Ahi vamos...')
    }

    console.timeEnd('Heavy Stuff Ended');

    return `${iterationNumber} iteraciones realizadas`;
}

const MemoCounter = () => {
    const { counter, increment } = useCounter(40_000);
    const myHeavyValue = useMemo(() => heavyStuff(counter), [counter]);
    return (
        <div className='bg-gradient flex flex-col gap-4'>
            <h1>Memo - useMemo</h1>

            <h4>Counter: {counter}</h4>
            <h4>Counter: {counter}</h4>


            <button className='bg-blue-500 text-white p-4 rounded-md cursor-pointer'
                onClick={increment}></button>

        </div>
    )
}

export default MemoCounter
