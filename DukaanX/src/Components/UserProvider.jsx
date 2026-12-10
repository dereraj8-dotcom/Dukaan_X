import { useState } from "react";
import { createContext } from "react";

export let UserContext=createContext();
function UserProvider({children}){
    const [user,setUser]=useState({
        username:"Guest User",
        email:"guest@gmail.com",
        contact:"0000000000",

    });
    return(
        <UserContext.Provider value={{user,setUser}}>
            {children}
        </UserContext.Provider>
    );
};

export default UserProvider;