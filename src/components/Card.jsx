import React from 'react'
import { Circle } from 'react-feather'

const Card = ({character}) => {
    const getCharStatus=(status)=>{
        switch(status){
            case 'Alive': return <Circle size={15} color='green' fill='green' className='inline mb-1'/>
            case 'Dead': return <Circle size={15} color='red'  fill='red' className='inline mb-1'/>
            default: return <Circle size={15} color='gray' fill='gray' className='inline mb-1'/>
        }
    }
  return (
    <li className='border-2 p-4 w-64 rounded-md'>
      <h1 className='text-xl font-bold'> <span className='px-1'>{getCharStatus(character.status)}</span>{character.name}</h1>
      <img className='my-3' src={character.image} alt={character.name}/>
      <span className='bg-teal-200 text-sm p-1 rounded-md'>{character.species}</span>
    </li>
  )
}

export default Card
