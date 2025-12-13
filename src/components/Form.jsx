import React, { useState } from 'react'
import plus from "../images/plus.png";
const Form = (props) => {
  return (
        <form className='addItemsForm' action={props.addTask} >
            <input type="text" name='task' placeholder='Add your task' onChange={({target})=>props.onChange(target.value)}/>
            <button>ADD <img src={plus} alt='+'/></button>
        </form>
  )
}

export default Form