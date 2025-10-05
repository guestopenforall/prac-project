import React from 'react'

const Cube = () => {

    const cube = (x:number): number => {
        return x**3
    }
  return (
    <div>{cube(2)}</div>
  )
}

export default Cube