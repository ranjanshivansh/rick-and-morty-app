import React from 'react'

const Button = ({clickHandler,buttonLabel,classes,disabled}) => {
  return (
    <div>
      <button className={`${classes}`} disabled={disabled} onClick={clickHandler}>{buttonLabel}</button>
    </div>
  )
}

export default Button
