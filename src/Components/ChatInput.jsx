import { useState } from "react";

function ChatInput({chatMessages,setChatMessages}){

    const [InputText,setInputText]=useState("")

    // function InputHandler(e){
    //     setInputText(e.target.value)
    // };
    
  function SendMessage(){
     const newChatMessages=
     [
      ...chatMessages,       
      {
        message: InputText,
        sender: "user"
      }
    ]
     setChatMessages(newChatMessages);
   

    const response=chatbot.getResponse(InputText)
     setChatMessages([
      ...newChatMessages,       
      {
        message: response,
        sender: "robot"
      }
    ]);
        
    setInputText('')
  }
    
      return (
  <div className="sticky bottom-0 bg-white p-3 border-t border-gray-200">
    <div className="flex items-center gap-3 max-w-4xl mx-auto">
      
      <input
        type="text"
        value={InputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Type your message..."
        className="
          flex-1
          px-4 py-3
          rounded-full
          border border-gray-300
          outline-none
          focus:border-green-500
          focus:ring-2
          focus:ring-green-200
          text-base
          shadow-sm
        "
      />

      <button
        onClick={SendMessage}
        className="
          bg-green-600
          hover:bg-green-700
          text-white
          px-6 py-3
          rounded-full
          font-medium
          transition
          shadow-md
        "
      >
        Send
      </button>

    </div>
  </div>

    );
}
export default ChatInput;