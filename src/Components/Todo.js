import React, { useEffect, useRef, useState } from 'react'
import { MdOutlineDeleteOutline } from "react-icons/md";
import { IoMdArrowRoundBack } from "react-icons/io";
import { CiEdit } from "react-icons/ci";
import './Todo.css'
import { useNavigate } from 'react-router-dom';

function Todo() {
  const navigateBack=useNavigate();
  const[toDoList,setToDoList]=useState([]);
  const[editTodo,setEditTodo]=useState(null);
  const inputRef=useRef();
  const editBtnRef=useRef([]);

  useEffect(()=>{
    inputRef.current.focus();
  })
  

  const addClick=()=>{
    
    if(editTodo){
      const updated=toDoList.map((todo)=>todo.id===editTodo.id ?
        (todo={id:todo.id,list:inputRef.current.value}) : (todo={id:todo.id,list:todo.list}));
        
      inputRef.current.value='';
      editBtnRef.current.forEach((btn)=>(btn.style.color="white")) ;
      setToDoList(updated);
      setEditTodo(null) 
    }else if(inputRef.current.value){
      setToDoList([...toDoList,{list:inputRef.current.value,id:Date.now()}]);
      inputRef.current.value='';
    }
    

  }
  const deleteClick=(id)=>{
    setToDoList(toDoList.filter((todo)=>todo.id!==id))
  }

  const editClick=(list,id,index)=>{    
    setEditTodo(toDoList.find((todo)=>todo.id===id));    
    inputRef.current.value=list;
    inputRef.current.focus();
    editBtnRef.current[index].style.color="red";    
  }

  

  return (
    
    <div className='container'>
      <IoMdArrowRoundBack className='back-btn' onClick={()=>navigateBack(-1)} />
        <h1 className="title">TODO APP</h1>
        <div className='adding-section'>
          <input className='input' type="text" name="" id="" placeholder='Enter Your Todo' ref={inputRef} />
          <button className='add-btn' onClick={addClick} >{editTodo ? "EDIT" : "ADD"}</button>
        </div>

        <div className="list-section">
          {toDoList.map((list,index)=>{
            return(
              <div className='list' key={list.id}>
                <h1 className='list-text'>{list.list}</h1>
                <div className="icon-box">
                  <CiEdit className='edit-icon on-edit' ref={(element)=>(editBtnRef.current[index]=element)} onClick={()=>editClick(list.list,list.id,index)}/>
                  <MdOutlineDeleteOutline className='delete-icon' onClick={()=>deleteClick(list.id)}/>
                </div>
              </div>
            )
          })}
        </div>
    </div>
  )
}

export default Todo
