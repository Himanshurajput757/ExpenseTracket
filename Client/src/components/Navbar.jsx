import React, { useEffect } from "react";
import Logo from "./shared/logo";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import axios from "axios";
import { toast } from "sonner";
import { jwtDecode } from "jwt-decode";

function Navbar() {
  
    const user = true;

    const navigate = useNavigate();
    const logoutHandler = async () => {
        try {
            // network call
            const res = await axios.get("http://localhost:4004/api/v1/logout");
            if(res.data.success){
              localStorage.removeItem("token");
                navigate("/login");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
            
        }
    }

    useEffect(()=>{
      const token = localStorage.getItem('token');

      if(!token || token == null || token == 'undefined') return;

      try {
              const decode = jwtDecode(token);

      const currentTime = Math.floor(Date.now() / 1000);
      const timeLeft = decode.exp - currentTime;

      if(timeLeft <= 0) {
        logoutHandler();
      }
      else {
        const logOutTimer = setTimeout(()=>{
            console.log("Token Expired, Logging out automatically...");
            logoutHandler();
        },timeLeft * 1000);

        return ()=> clearTimeout(logOutTimer);
      }

      } catch (error) {
        console.error("Invalid token format, logging out...", error);
        logoutHandler();
      }

    },[navigate]);

  return (
    <div className="border-b border-gray-300 ">
     <div className="flex  items-center justify-between max-w-7xl mx-auto h-16   " >
         <Logo />
      {user ? (
        <Popover>
          <PopoverTrigger>
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" />
            </Avatar>
          </PopoverTrigger>
          <PopoverContent>
            <Button variant="link" onClick={logoutHandler} >Logout</Button>
          </PopoverContent>
        </Popover>
      ) : (
        <div className="flex items-center gap-2 ">
          <Link to="/login"><Button variant="outline">Login</Button></Link>
          <Link to="/signup"><Button>Signup</Button></Link>
        </div>
      )}
     </div>
    </div>
  );
}

export default Navbar;
