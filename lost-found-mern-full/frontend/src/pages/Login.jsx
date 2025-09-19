import React, { useState } from 'react'
import API from '../utils/api'

export default function Login(){
  const [indexNumber, setIndex] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      const res = await API.post('/auth/login', { indexNumber, password })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      window.location.href = '/'
    } catch (err) { setMsg(err.response?.data?.message || 'Error') }
  }

  return (
    <div style={{maxWidth:400, margin:'2rem auto'}}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input placeholder="Index Number" value={indexNumber} onChange={e=>setIndex(e.target.value)} required />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button type="submit">Login</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  )
}
