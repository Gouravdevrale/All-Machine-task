import React from 'react'
import useAuthStatus from '../hooks/useAuthStatus'
import Loader from './Loader'
import { Navigate, Outlet } from 'react-router-dom'

const PrivateComponent = () => {

    const { checkStatus, authenticated } = useAuthStatus()

    if (checkStatus) {
        return <Loader loadingMessage='Checking User' />
    }

    return authenticated ? <Outlet /> : <Navigate to={"/login"} />

}

export default PrivateComponent
