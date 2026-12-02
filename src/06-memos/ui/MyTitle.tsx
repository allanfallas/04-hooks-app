import React, { memo } from 'react'

interface Props {
    title: string;
}
const MyTitle = memo(({ title }: Props) => {
    console.log('MyTitle re-render')

    return (
        <div>
            <h1>{title}</h1>
        </div>
    )
})

export default MyTitle
