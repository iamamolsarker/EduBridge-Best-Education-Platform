import React from 'react';
import useAuth from '../hooks/useAuth';
import useUserRole from '../hooks/useUserRole';
import Loading from '../Component/Loading/Loading';
import { Navigate } from 'react-router';

const AdminRoute = ({children}) => {
    const {user, loading} = useAuth();
    const {role, roleLoading} = useUserRole()

    if(loading || roleLoading){
        return <Loading></Loading>
    }

    if(!user || role !== "admin"){
        return <Navigate to='/forbidden'></Navigate>
    }
    return children;
};

export default AdminRoute;