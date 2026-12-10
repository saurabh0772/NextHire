import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ROLES } from '@/constants/roles';

const ProtectedRoute = ({ children, allowedRoles = [ROLES.RECRUITER] }) => {
    const { user } = useSelector((store) => store.auth);
    const navigate = useNavigate();

    const isAuthorized = Boolean(
        user && (!allowedRoles || allowedRoles.length === 0 || allowedRoles.includes(user.role))
    );

    useEffect(() => {
        if (!isAuthorized) {
            navigate('/');
        }
    }, [isAuthorized, navigate]);

    if (!isAuthorized) {
        return null;
    }

    return <>{children}</>;
};

export default ProtectedRoute;

