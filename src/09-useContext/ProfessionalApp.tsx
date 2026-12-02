import React from 'react'
import { RouterProvider } from 'react-router'
import { appRouter } from './router/app.router'
import UserContextProvider from './context/UserContext'

const ProfessionalApp = () => {
    return (
        <UserContextProvider>
            <div className='bg-gradiend flex flex-col'>
                <RouterProvider router={appRouter}></RouterProvider>
                <h1>Professional APP</h1>
            </div>
        </UserContextProvider>

    )
}

export default ProfessionalApp
