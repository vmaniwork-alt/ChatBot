import './App.css'
import { useState } from "react";
import ChatInput from './Components/ChatInput'
import ChatMessages from './Components/ChatMessages';

function App() {
   const [chatMessages, setChatMessages] = useState([]);

  return (
    <div className='max-w-2xl ml-auto mr-auto flex flex-col h-screen'>
   
   <ChatMessages
    chatMessages={chatMessages}
   />
   <ChatInput 
    chatMessages={chatMessages}
    setChatMessages={setChatMessages}
   />
   </div>
  );
}

export default App
