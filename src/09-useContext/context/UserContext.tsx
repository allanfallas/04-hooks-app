import React, { createContext, useEffect, useState, type PropsWithChildren } from 'react'
import { users, type User } from '../data/user-mock.data'

/*
interface UserContextProps {
    children: React.ReactNode
}
*/
type authStatus = 'checking' | 'authenticated' | 'not-authenticated'

interface UserContextProps {
    authStatus: authStatus,
    isAuthenticated: boolean,
    user: User | null,

    login: (userId: number) => boolean,
    logout: () => void
}

export const UserContext = createContext<UserContextProps>({} as UserContextProps)

//HOC High Order Component
const UserContextProvider = ({ children }: PropsWithChildren) => {

    const [authStatus, setAuthStatus] = useState<authStatus>('checking');
    const [user, setUser] = useState<User | null>(null);

    const handleLogin = (userId: number) => {
        const user = users.find(user => user.id === userId);
        if (!user) {
            console.log(`User not found ${userId}`);
            setUser(null);
            setAuthStatus('not-authenticated');
            return false;
        }
        setUser(user);
        setAuthStatus('authenticated');

        console.log('User en context', { user });
        localStorage.setItem('userId', userId.toString());
        return true;
    }

    const handleLogout = () => {
        console.log('logout');
        setUser(null);
        setAuthStatus('not-authenticated');
        localStorage.removeItem('userId');
    }

    useEffect(() => {
        const storedUserId = localStorage.getItem('userId');
        if (storedUserId) {
            handleLogin(+storedUserId);
            return;
        }
        handleLogout();
    }, []);

    return (
        <UserContext value={{
            authStatus: authStatus,
            isAuthenticated: authStatus === 'authenticated',
            user: user,
            login: handleLogin,
            logout: handleLogout
        }}>
            {children}
        </UserContext>
    )
}

export default UserContextProvider
