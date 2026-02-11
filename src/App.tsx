
import { useEffect, useRef, useState } from 'react';
import './App.css'
//imp: websocket on the client is natively available



function App() {

  const [messages, setMessages] = useState(["hi there", "hello"]);
  const wsRef = useRef();



  useEffect(() => {
    const ws = new WebSocket("http://localhost:8080"); //this is how you create a ws connection to a backend server.
    ws.onmessage = (event) => {
      setMessages(m=>[...m, event.data])
    }
    wsRef.current = ws;
    ws.onopen = () => {
      ws.send(JSON.stringify({
        type: "join",
        payload: {
          roomId:"red"
        }
      }))
    }
  }, []);  

  return (
    
    <div className='h-screen bg-black '>
      <br /><br />
      <div className='h-[80vh] bg-gray-700'>
        {messages.map(message =>
          <div className='m-8'>
            <span className='bg-white text-black rounded p-4'>
                  {message}
            </span>
          </div>
        )}
      </div>
      <div className='w-full bg-gray-800 flex p-4'>
        <input id ="message" className="flex-1 p-4 border-amber-400 text-white bg-gray-500"></input>
        <button onClick={() => {
          const message = document.getElementById("message")?.value; 
          wsRef.current.send(JSON.stringify({
            type: "chat",
            payload: {
              message: message
            }
          }))
        } 

        } className='bg-emerald-500 text-white border-black'>
          Send Message
        </button>
      </div>
      
  </div>
  
  )
}

export default App
