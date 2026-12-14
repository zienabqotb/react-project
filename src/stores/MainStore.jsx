import { createContext, useState } from "react";
export const globalStore = createContext();

const MainStore=({children})=>{
const [email, setEmail] = useState(() => localStorage.getItem("email") || "");

    return(
        <globalStore.Provider value={{email,setEmail}}>
            {children}
        </globalStore.Provider>
    )
}
export{ MainStore} ;
