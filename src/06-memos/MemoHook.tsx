import React, { useCallback, useState } from 'react'
import MyTitle from './ui/MyTitle';
import MySubTitle from './ui/MySubTitle';

const MemoHook = () => {

    const [title, setTitle] = useState('Hola');
    const [subTitle, setSubTitle] = useState('Mundo');

    const handleMyAPI = useCallback(() => {
        console.log('llamar mi API')
    }, [subTitle])


    return (
        <div className='bg-gradient flex flex-col gap-4'>
            <h1 className='text-2xl font-thin text-white'>MemoApp</h1>

            <MyTitle title={title}></MyTitle>
            <MySubTitle callMyAPI={handleMyAPI} subTitle={subTitle}></MySubTitle>


            <h6>Mi subtitulo</h6>

            <button className='bg-blue-500 text-white px-4 py-2 rouded-md cursor-pointer'
                onClick={() => setTitle('Hello')}>
                Cambiar Titulo
            </button>

            <button className='bg-blue-500 text-white px-4 py-2 rouded-md cursor-pointer'
                onClick={() => setSubTitle('World')}>
                Cambiar Subtitulo
            </button>
        </div>
    )
}

export default MemoHook
