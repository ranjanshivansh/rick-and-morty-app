import React from 'react'
import Card from './Card';
const CardList = ({characters}) => {
    const createCards=()=>{
        return characters.map((character,id)=>{
           return <Card key={character.id} character={character} />
        })
    }
  return (
    <div className='px-4 mt-5'>
      <ul className='flex flex-wrap gap-4 justify-center'>
        {characters && createCards()}
      </ul>
    </div>
  )
}

export default CardList
