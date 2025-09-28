import { useState,useEffect } from 'react'
import './App.css'
import Navbar from './component/Navbar'

function App() {
  const [temp, settemp] = useState({ link: "", username: "", password: "" })
  const [form, setform] = useState(() => {
    const saved = localStorage.getItem("form");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [copyname,setcopyname] = useState(null)
  const [copypassword,setcopypassword] = useState(null)
  const [toggle,settoggle] =useState(false)


  useEffect(() => {
    const saved = localStorage.getItem("form")
    if(saved){
      setform(JSON.parse(saved))
    }
    
  }, [])

  useEffect(() => {
  localStorage.setItem("form",JSON.stringify(form))
  
    
  }, [form])
  
  

  const handlechange = (e) => {

    settemp({ ...temp, [e.target.name]: e.target.value })

  }
  const handleclick = () => {
   if(!temp.link.trim()||!temp.username.trim()||!temp.password.trim()){
      alert("Please enter the data in all  three fields")
      return;
   }

    setform([...form, temp])
    settemp({ link: "", username: "", password: "" })
    
    console.log(form)

  }
  const handledelete=(item,index)=>{
     if(confirm(`Are you realy want to delete the whole ${item.link} Entity`))
       setform(form.filter((_,i)=>index!==i))

  }
  const handlecopyname=(text,index)=>{
     navigator.clipboard.writeText(text);
    
     setcopyname(index);
     setTimeout(() => {
      setcopyname(null)
     }, (1000));

    
  }
  const handlecopypassword=(text,index)=>{
    navigator.clipboard.writeText(text);
   
    setcopypassword(index);
    setTimeout(() => {
     setcopypassword(null)
    }, (1000));

   
 }
 const deleteall=()=>{
  if(confirm("Do you want to delte all the  entities ! "))
  setform([])
 }
 const handletoggle=()=>{
    settoggle(!toggle)
 }

  return (
    <>
      <div className="main  w-full h-screen bg-slate-200">
        <Navbar />
        <div className="body  flex flex-col items-center w-full p-[20px]">
        <h1 className='text-green-600  text-3xl font-medium p-[20px] '  ><span className='text-gray-900' >&lt;</span>Pass<span className='text-gray-900 ' >Wo/&gt;</span></h1>
        <h2 className='text-gray-900 text-2xl p-[15px] ' >Your Own Password Manager</h2>
                 

          <input className='p-4 border border-gray-800  w-[80%] rounded-full ' name='link' value={temp.link} placeholder='www.example.com' type="text" onChange={handlechange} />
          <div className='w-full flex justify-center items-center gap-[20px] p-[20px] '>
            <input className='p-4 border border-gray-800 w-[60%]  rounded-full' placeholder=' Username' name='username' value={temp.username} type="text" onChange={handlechange} />
            <input className='p-4 border border-gray-800  w-[20%] rounded-full relative' placeholder='Password' type={toggle?"text":"password"} name='password' value={temp.password} onChange={handlechange} />
           {toggle? <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="" className='absolute right-60 '  onClick={handletoggle}><path d="m644-428-58-58q9-47-27-88t-93-32l-58-58q17-8 34.5-12t37.5-4q75 0 127.5 52.5T660-500q0 20-4 37.5T644-428Zm128 126-58-56q38-29 67.5-63.5T832-500q-50-101-143.5-160.5T480-720q-29 0-57 4t-55 12l-62-62q41-17 84-25.5t90-8.5q151 0 269 83.5T920-500q-23 59-60.5 109.5T772-302Zm20 246L624-222q-35 11-70.5 16.5T480-200q-151 0-269-83.5T40-500q21-53 53-98.5t73-81.5L56-792l56-56 736 736-56 56ZM222-624q-29 26-53 57t-41 67q50 101 143.5 160.5T480-280q20 0 39-2.5t39-5.5l-36-38q-11 3-21 4.5t-21 1.5q-75 0-127.5-52.5T300-500q0-11 1.5-21t4.5-21l-84-82Zm319 93Zm-151 75Z"/></svg>:<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="" className='absolute right-60 '  onClick={handletoggle} ><path d="M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-146 0-266-81.5T40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200Zm0-300Zm0 220q113 0 207.5-59.5T832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280Z"/></svg>}
            </div>

          <button className='bg-green-600 text-2xl font-bold px-[40px] py-[10px] rounded-full hover:bg-green-500 border-green-700 ' onClick={handleclick} >Save
            
          </button>
        </div>
        {form.length > 0 && <div className='tables  w-full  text-xl flex flex-col  ' >

          <div className="overflow-x-auto p-6">
            <table className="table-auto w-full border-collapse border border-gray-300 shadow-lg rounded-lg">
              <thead className="bg-gray-800 text-white  font-bold ">
                <tr>
                <th className="px-6 py-3 text-center">Sr no:</th>
                  <th className="px-6 py-3 text-center">Website Link</th>
                  <th className="px-6 py-3 text-center">Username</th>
                  <th className="px-6 py-3 text-center">Password</th>
                  <th className="px-6 py-3 text-center"></th>
                </tr>
              </thead>
              <tbody>
                {
                  form.map((item,index)=>(
                    <tr className="odd:bg-gray-100 even:bg-white hover:bg-gray-200 transition"  key={index} >
                        <td className="border border-gray-300 px-6 py-4">{index+1}</td>
                  <td className="border border-gray-300 px-6 py-4"><a href={item.link} target='_blank' >{item.link}</a></td>
                  <td className="border border-gray-300 px-6 py-4   "><span className='flex justify-between'>{item.username} { index===copyname? <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill=""><path d="M268-240 42-466l57-56 170 170 56 56-57 56Zm226 0L268-466l56-57 170 170 368-368 56 57-424 424Zm0-226-57-56 198-198 57 56-198 198Z"/></svg> :<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="" className='hover:scale-110' onClick={()=>handlecopyname(item.username,index)} ><path d="M360-240q-33 0-56.5-23.5T280-320v-480q0-33 23.5-56.5T360-880h360q33 0 56.5 23.5T800-800v480q0 33-23.5 56.5T720-240H360Zm0-80h360v-480H360v480ZM200-80q-33 0-56.5-23.5T120-160v-560h80v560h440v80H200Zm160-240v-480 480Z"/></svg>}</span></td>
                  <td className="border border-gray-300 px-6 py-4   "><span className='flex justify-between' >XXXX{ index===copypassword? <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill=""><path d="M268-240 42-466l57-56 170 170 56 56-57 56Zm226 0L268-466l56-57 170 170 368-368 56 57-424 424Zm0-226-57-56 198-198 57 56-198 198Z"/></svg> :<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="" className='hover:scale-110' onClick={()=>handlecopypassword(item.password,index)} ><path d="M360-240q-33 0-56.5-23.5T280-320v-480q0-33 23.5-56.5T360-880h360q33 0 56.5 23.5T800-800v480q0 33-23.5 56.5T720-240H360Zm0-80h360v-480H360v480ZM200-80q-33 0-56.5-23.5T120-160v-560h80v560h440v80H200Zm160-240v-480 480Z"/></svg>}</span></td>
                  <td className="border border-gray-300 px-6 py-4  "><svg xmlns="http://www.w3.org/2000/svg"  className='hover:fill-red-500 hover:scale-115' height="24px" viewBox="0 -960 960 960" width="24px" fill=""  onClick={()=>handledelete(item,index)} ><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg></td>
                </tr>
                  ))
                }
              </tbody>
            </table>
          </div>
               <button className='bg-red-700 text-white m-auto px-[30px] py-[12px] text-xl hover:font-bold  rounded-2xl '  onClick={deleteall} >Delete All</button>
        </div>}
      </div>
    </>
  )
}

export default App
