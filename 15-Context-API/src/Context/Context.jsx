import { useState } from "react";
import { createContext } from "react";

export const Mystore = createContext();

export const ContextProvider = ({children}) => {

    const [data, setData] = useState("I'm beign rendered")

    return(
       < Mystore.Provider value = {{data, setData}}> 
            {children}
       </Mystore.Provider>
    )

}