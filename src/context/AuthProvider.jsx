import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/Localstoage'

export const AuthContext = createContext()

function AuthProvider({ children }) {

    //    localStorage.clear()

    const [employee, setEmployee] = useState([])


    useEffect(() => {

        const existingEmployee = localStorage.getItem("Employee")
    
        if (!existingEmployee) {
            setLocalStorage()
        }
    
        const { employee } = getLocalStorage()
    
        setEmployee(employee)
    
    }, [])

    return (
        <AuthContext.Provider value={{employee,setEmployee}}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider



