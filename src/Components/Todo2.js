import React, { useRef, useState } from 'react'
import { MdOutlineDeleteOutline } from "react-icons/md";
import { IoMdArrowRoundBack } from "react-icons/io";
import { CiEdit } from "react-icons/ci";


function Todo2() {

    const [todoList,setTodoList]=useState([]);
    const [editTodo,setEditTodo]=useState(null);
    const editButtonRef=useRef([])
    const inputRef=useRef();

    const addClick=()=>{
      setTodoList([...todoList,{list:inputRef.current.value,id:Date.now()}]);
    }

  return (
    
    <div className='container'>
      <IoMdArrowRoundBack className='back-btn'/>
      <h1 className="title">TODO APP</h1>
      <div className="adding-section">
        <input className='input' type="text" name="" id="" placeholder='Enter your todo' ref={inputRef} />
        <button className="add-btn" onClick={addClick}>ADD</button>
      </div>

      <div className="list-section">
        {todoList.map((list,index)=>{
          return(
            <div className="list" key={list.id}>
              <h1 className="list-text">{list-list}</h1>
              <div className="icon-box">
                <CiEdit className='edit-icon on-edit'/>
                <MdOutlineDeleteOutline className='delete-icon'/>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Todo2
