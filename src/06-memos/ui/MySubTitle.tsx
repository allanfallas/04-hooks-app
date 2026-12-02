import React, { memo } from 'react'

interface Props {
    subTitle: string,
    callMyAPI: () => void
}

const MySubTitle = memo(({ subTitle, callMyAPI }: Props) => {
    console.log('MySubTitle re-render')
    return (
        <div>
            <h6 className='text-2xl font-bold'>{subTitle}</h6>
            <button onClick={callMyAPI} className='bg-indigo-500 text-white p-2 rouded-md cursor-pointer'>Llamar a funcion</button>
        </div>

    )
})

export default MySubTitle
