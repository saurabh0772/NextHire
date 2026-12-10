import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getCurrentUserApi } from '@/features/auth/auth.api';
import { setUser } from '@/features/auth/authSlice';
import AppRoutes from '@/routes/AppRoutes';

function App() {
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem('token');
                if (token) {
                    const data = await getCurrentUserApi();
                    if (data.success) {
                        dispatch(setUser(data));
                    }
                }
            } catch (error) {
                console.log('Session restore failed:', error);
                localStorage.removeItem('token');
                dispatch(setUser(null));
            }
        };

        fetchUser();
    }, [dispatch]);

    return <AppRoutes />;
}

export default App;
