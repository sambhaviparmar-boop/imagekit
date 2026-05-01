import { createContext, useState } from "react";

export const MyStore = createContext()
export const ContextProvider = ({children})=>{
const [toggle, setToggle] = useState(false);




    return (
        <MyStore.Provider value={{toggle , setToggle }}>
            {children}
        </MyStore.Provider>
    )
};