import { createContext, useContext, useState } from "react"
const mycontext = createContext()
function ActiveTabProductDeatails({children}) {
    
  const [activeHead, setactiveHead] = useState("des");
  return (
    <mycontext.Provider value={{activeHead,setactiveHead}}>
      {children}
    </mycontext.Provider>
  )
}

export default ActiveTabProductDeatails
export const useActiveTab = () => useContext(mycontext);