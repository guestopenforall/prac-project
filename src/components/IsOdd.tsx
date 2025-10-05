import React from 'react'

const IsOdd = () => {

    const isOdd = (x: number): boolean => {
        return !(x % 2 == 0)
    }
  return (
    <div>
        {isOdd(1) ? "the given number is odd" : " the given number is Not odd"}
    </div>
  )
}

export default IsOdd