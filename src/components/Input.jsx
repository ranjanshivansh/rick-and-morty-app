import React from 'react'

const Input = ({type,placeholder,changeHandler}) => {
  return (
    <div className='m-2'>
      <input className='p-2 w-full border-black border-2 rounded-md' type={type} placeholder={placeholder} onChange={changeHandler} />
    </div>
  )
}

export default Input
