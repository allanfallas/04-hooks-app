import { UserContext } from '@/09-useContext/context/UserContext'
import { Button } from '@/components/ui/button';
import React, { use } from 'react'
import { Link } from 'react-router'

const AboutPage = () => {

    const { isAuthenticated, logout } = use(UserContext);

    return (
        <div className='flex flex-col items-center justify-center min-h-screen'>
            <h1 className='text-4xl font-bold'>Acerca de mi</h1>
            <hr></hr>
            <div className='flex flex-col gap-2 pb-3'>
                <Link className='hover:text-blue-500 underline text-2xl' to='/profile'>Perfil</Link>
                {
                    isAuthenticated ? (
                        <Button onClick={logout} variant='destructive' className="mt-4">Salir</Button>
                    ) : (
                        <Link className='hover:text-blue-500 underline text-2xl' to='/login'>Iniciar Sesion</Link>

                    )
                }
            </div>
        </div>
    )
}

export default AboutPage
