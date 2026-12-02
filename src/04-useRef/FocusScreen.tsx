import React, { useRef } from 'react'

const FocusScreen = () => {

    const inputRef = useRef<HTMLInputElement>(null);

    const handleClick = () => {
        inputRef.current?.select();
    }

    return (
        <div className='bg-gradient flex flex-col gap-4'>

            <h1 className='text-2xl font-thin text-white'></h1>

            <input type='text' className='bg-white text-black px-4 py-2 rounded-md'></input>

            <button onClick={handleClick} className='bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer'>Set Focus</button>

        </div>
    )
}

export default FocusScreen
