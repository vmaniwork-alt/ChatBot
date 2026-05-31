import { useEffect, useRef, useState } from 'react';
import ChatMessage from './ChatMessage';


function ChatMessages({chatMessages}) {
  const containerRef=useRef(null);

  useEffect(()=>{
    const containerElm=containerRef.current
    if(containerElm){
      containerElm.scrollTop=containerElm.scrollHeight;
    }
  },[chatMessages])
  return (
    <div className='flex-1 overflow-y-auto p-4 [&::-webkit-scrollbar]:hidden'
    ref={containerRef}>
     
      {chatMessages.map((chatMessage, index) => (
        <ChatMessage
          message={chatMessage.message}
          sender={chatMessage.sender}
          key={index}
          
        />
      
      ))}
    </div>
  );
}

export default ChatMessages;