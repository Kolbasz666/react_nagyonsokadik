import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  //const [count, setCount] = useState(0)

  const baseUrl = 'http://127.1.1.1:3000'

  async function login() {
    const response = await fetch(baseUrl + '/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'Application/json'
      },
      body: JSON.stringify({
        username: loginUsername.value,
        password: loginPassword.value
      })
    })
    const result = await response.json()
    console.log(result.token)
    sessionStorage.setItem('token', result.token)
  }

  //const token = 'ez lesz a token...'

  async function getUsers() {
    const response = await fetch(baseUrl + '/users',{
      headers:{
        'authorization':sessionStorage.getItem('token')
      }
    })
    const result = await response.json()
    console.log(result)
  }
  function logout(){
    sessionStorage.setItem('token',undefined)
  }

  return (
    <>
      <div>
        <label htmlFor="loginUsername">Felhasználónév: </label>
        <input type="text" name="loginUsername" id="loginUsername" /><br />
        <label htmlFor="loginPassword">Jelszó: </label>
        <input type="password" name="loginPassword" id="loginPassword" /><br />
        <button onClick={login}>Bejelentkezés</button>
      </div>
      <div>
        <button onClick={getUsers}>Users</button>
      </div>
      <div>
        <button onClick={logout}>Kijelenkezés</button>
      </div>
    </>
  )
}

export default App
