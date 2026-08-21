import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'
import { getLocalStorage, setLocalStorage } from './utils/Localstoage'

function App() {
  const Authdata = useContext(AuthContext)
  const [LoggedInUserData, setLoggedInUserData] = useState(null)
  const [user, setuser] = useState(null)

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if (loggedInUser) {
      const userdata = JSON.parse(loggedInUser)
      setuser(userdata.role)
      setLoggedInUserData(userdata.data)

    }
  }, [])
  const handleLogin = (email, password) => {
    if (email == "admin@gmail.com" && password == "123") {
      const { admin } = getLocalStorage()
      const adminUser = admin.find(
        (e) => email == e.email && password == e.password
      )
      setuser('admin')
      setLoggedInUserData(adminUser)
      localStorage.setItem(
        'loggedInUser',
        JSON.stringify({
          role: 'admin',
          data: adminUser
        })
      )
    }
    else if (Authdata) {
      const employee = Authdata.employee.find((e) => email == e.email && password == e.password)
      if (employee) {
        setuser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
      }
    } else {
      alert("Invalid credential")
    }

  }

  return (
    <>

      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user == 'admin' ? <AdminDashboard changeuser={setuser} data={LoggedInUserData} /> : (user == 'employee' ? < EmployeeDashboard changeuser={setuser} data={LoggedInUserData} /> : null)}

    </>
  )
}

export default App