import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();


const Context = ({ children }) => {
    
    const [isLogin,setIsLogin] = useState (!!localStorage.getItem ("token"));

    const [user,setUser] = useState (JSON.parse (localStorage.getItem ("user")));



    const navigate = useNavigate ()

    const api = "http://localhost:5000";

    useEffect (()=> {
        if (isLogin) {
            navigate ("/");
        }
        
    },[isLogin])

    useEffect (()=> {
        const login = localStorage.getItem ("token");
        if (!login) {
            navigate ("/login")
            console.log(localStorage.getItem ("token"))
        } else {
            navigate ("/")
        }
    },[isLogin])

    useEffect (()=> {
        console.log(user);
    },[])

    

  return <AppContext.Provider
  value={{isLogin,setIsLogin,api,setUser,user}}>
        {children}
    </AppContext.Provider>;
};

export default Context;
