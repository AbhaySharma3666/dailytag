import { useAuth } from '../context/AuthProvider';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


export function useRequireAuth() {
    const { user, loading } = useAuth();
    const nav = useNavigate();


    useEffect(() => {
        if (!loading && !user) nav('/login');
    }, [loading, user, nav]);


    return { user, loading };
}