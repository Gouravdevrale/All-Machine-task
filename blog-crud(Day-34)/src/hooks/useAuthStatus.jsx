import { useEffect, useState } from "react"
import { useSelector } from "react-redux"

const useAuthStatus = () => {

    const { user } = useSelector(state => state.auth)

    const [checkStatus, setCheckStatus] = useState(true)
    const [authenticated, setAuthenticated] = useState(false)

    useEffect(() => {
        user ? setAuthenticated(true) : setAuthenticated(false)
        setCheckStatus(false)
    }, [user])

    return { checkStatus, authenticated }

}


export default useAuthStatus