import React, { useEffect, useMemo, useState } from 'react'
import { io } from "socket.io-client"

const App = () => {
  const [message, setMessage] = useState()
  const [messages, setMessages] = useState([])
  const [room, setRoom] = useState()
  const [roomName, setRoomName] = useState("")
  const [socketId, setSocketId] = useState()
  const socket = useMemo(() => io("http://localhost:3000", {
    withCredentials: true
  }), [])

  console.log(messages)

  const handleSubmit = (e) => {
    e.preventDefault()
    socket.emit("message", { message, room })
    setMessage("")
  }

  const handleJoinRoom = (e) => {
    e.preventDefault()
    socket.emit('join-room', roomName)
    setRoomName("")
  }

  useEffect(() => {
    socket.on("connect", () => {
      setSocketId(socket.id)
      console.log("connected", socket.id)
    })
    socket.on("Welcome", (s) => {
      console.log(s)
    })
    socket.on("recieved-message", (data) => {
      console.log(data)
      setMessages((messages) => [...messages, data])
    })

    return () => {
      socket.disconnect
    }
  }, [])


  return (

    <div className='flex items-center justify-center flex-col gap-3'>
      <form onSubmit={handleJoinRoom}>
        <h5>Join Room</h5>
        <input type="text" value={roomName} onChange={(e) => setRoomName(e.target.value)} className='px-10 py-2 rounded-md border border-black' />
        <input type="submit" value='Join' className='px-6 py-2 bg-blue-400 text-white rounded-md' />
      </form>
      <h1 className='text-3xl'>Welcome to socket.io</h1>
      <p>Your Socket Id is <b>{socketId}</b></p>
      <form onSubmit={handleSubmit} className='flex items-start p-3 border-2 rounded-md  justify-center flex-col gap-3'>
        <input type="text" value={message} placeholder='Message' onChange={(e) => setMessage(e.target.value)} className='px-10 py-2 rounded-md border border-black' />
        <input type="text" value={room} placeholder='Room' onChange={(e) => setRoom(e.target.value)} className='px-10 py-2 rounded-md border border-black' />
        <input type="submit" className='px-6 py-2 bg-blue-400 text-white rounded-md' />
      </form>
      <div>
        {
          messages.map((m, i) => (
            <p key={i} className='text-black'>{m}</p>
          ))
        }
      </div>
    </div>
  )
}

export default App
