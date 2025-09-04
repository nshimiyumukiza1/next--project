
import React from 'react'

interface user {
  id:number,
  name:string
}

const page = async () => {
const res =  await fetch('https://jsonplaceholder.typicode.com/users')
const users:user[] = await res.json();
  return (
    <div>
      <h1>hello bro!</h1>
      <h2>Users</h2>
      <ul>
        {users.map(user =>
          <li key={user.id}>{user.name}</li>
        )}
      </ul>
    </div>
  )
}

export default page
