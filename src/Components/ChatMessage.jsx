import User from "../assets/users.png"
import Robot from "../assets/robo.png"

function ChatMessage({message,sender}){  
  return(
        <div className={sender === "user" ?
            "flex items-center justify-end gap-2  p-2 rounded-lg ml-auto"  : 
            "flex items-center justify-start gap-2 p-2 rounded-lg mr-auto"}>
            {sender === "robot" &&(
            <img src={Robot} alt="Robot" className="h-[40px]" />)}
            <span className="bg-gray-200 px-4 py-2 rounded-lg max-w-sm">
                  {message}
            </span>
          
            {sender === "user" &&(
                <img src={User} alt="User" className="h-[36px]" />)}
        </div>
    );
}

export default ChatMessage;