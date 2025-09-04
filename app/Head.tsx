import React from 'react'
interface student {
    name :string,
    age : number,
    isAdmin : boolean

}
const Head = (props :student) => {
  return (
    <div>
      <h1>your name:{props.name}</h1>
      <p>your age: {props.age}</p>
      <p>are you admin ? {props.isAdmin ? 'yes': 'no'}</p>
    </div>
  )
}

export default Head
