import { useState } from 'react'

import './App.css'

function App() {
  localStorage.setItem('name','khushi');
  const [heading, setheading] = useState('');

  const[note,setNote] = useState('');
       const[task,setTask] = useState([]);


       function submitnotes(e){
        e.preventDefault();

        const newtask =[...task ];
        newtask.push({heading, note});
     setTask(newtask);
        console.log("submitted")
        setNote('');
        setheading('')
       }

  const deletenote = (idx) => {
    const newtask =[...task];
    newtask.splice(idx,1);
    setTask(newtask);

  }

  return (
   <>
<div className="container">
   <form    
   className='left'
   onSubmit={submitnotes} >


    <h1>Add the notes</h1>
    <input type="text"placeholder='Enter The Name'
    value={heading} onChange={(e) => setheading(e.target.value)} />

    <textarea type = "text" placeholder='Write Note' 
    value={note} onChange={(e)=>setNote(e.target.value)}></textarea>

    <button>Submit</button>

  </form>

 <div className="right">
  <h1>Recent Add</h1>
  <div className="boxes">
   {task.map((elem,idx) =>{
    return(
     
      <div key={idx} className="box">
         <div className="cross" onClick={()=>{deletenote(idx)}}><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmzJfEx1rD2oi9S1PTPAqE4wb1vJIC3UyLXg&s" alt="" /></div>
        <h2>{elem.heading}</h2>
        <p>{elem.note}</p>
      </div>
    )
   })}
  </div>
 </div>

</div>
   </>
     
  )
}

export default App
