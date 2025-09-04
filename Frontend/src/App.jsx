import { Button, Container, TextField, Typography } from '@mui/material'
import React, { useEffect, useMemo, useState } from 'react'
import { io } from "socket.io-client"

const App = () => {
  const [message, setMessage] = useState()
  const socket = useMemo(() => io("http://localhost:3000"), [])

  const handleSubmit = (e) => {
    e.preventDefault()
    socket.emit("message", `${socket.id} says ${message}`)
    setMessage("")
  }

  useEffect(() => {
    socket.on("connect", () => {
      console.log("connected", socket.id)
    })
    socket.on("Welcome", (s) => {
      console.log(s)
    })
    socket.on("recieved-message", (data) => {
      console.log(data)
    })

    return () => {
      socket.disconnect
    }
  }, [])


  return (
    
    <div>
      <h1>Welcome to socket.io</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" value={message} onChange={(e) => setMessage(e.target.value)}/>
        <input type="submit" />
      </form>
    </div>
  )
}

export default App
