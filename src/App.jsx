import { useState,useCallback ,useEffect,useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const[number,setNumber]=useState(false)
   const[char,setChar]=useState(false)
    const[password,setPassword]=useState("")

    
    const passwordgenerator=useCallback(()=>{
      let pass=""
      let str="ABCDEGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
      if(number)
        str+="0123456789"
      if(char)
        str=str+"@#$"
      for(let i=0;i<length;i++)
      {
        let c=Math.floor(Math.random()*str.length)
        pass+=str.charAt(c)
      
      }
      setPassword(pass)
    
    },[length,char,number,setPassword])
useEffect(()=>{passwordgenerator()},[length,number,char,passwordgenerator])

const passwordRef=useRef(null)
const copypasswordclipboard=useCallback(()=>{
  
  passwordRef.current?.select()
  window.navigator.clipboard.writeText(password)
  alert(" password copied to clipboard")
},[password])
    

  return (
    <>
      <div>
        <h1>password generator</h1>
        <input type="text" value={password} placeholder="password" 
        readOnly
         ref={passwordRef}
        />  
        <button onClick={copypasswordclipboard}>copy</button>

     
      <div style={{ marginTop: "20px" }}>
        <label>Length:{length}
         <input 
         type="range" 
         min={6} 
         max={10} 
         value={length}
         onChange={(e)=>setLength(Number(e.target.value))
         }
         />
         </label>
         
          </div>

          <div>
          <label> number
         
        
            <input type="checkbox" checked={number}
            id="number" 
            onChange={(e)=>setNumber((prev)=>!prev)}
            />
            </label>
       
          </div>

           
           
           
          <div>
            <label> character
<input type="checkbox" checked={char} id="number"
onChange={(e)=>setChar((prev)=>!prev)}/>
            </label>
          </div>
           
      </div>
    </>
  )
}

export default App
