import React from 'react'

const IsVowel = () => {
    const isVowel = (char:string): boolean => {
        //const arr = ["a", "e", "i", "o", "u", "A","E","I","O","U"]
        //const ch = char.toLowerCase()
    return char == "a" || char == "e" || char == "i" ||char == "o" ||char == "u"  
  
    }
  return (
    <div>
        {isVowel('e') ? "yess vowel" : " not vowel"}
    </div>
  )
}

export default IsVowel