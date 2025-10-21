import React from 'react'

type UserCardProps = {
    user: {
        id: number;
        name: string;
        email: string;
        phone: string;
        website: string;
    }
}
    
const UserCard = ({user}: UserCardProps) => {
  return (
      <div key={user.id} className="w-full h-full border p-4 rounded shadow">
            <h2 className="text-xl font-bold mb-2">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>
            <p className="text-gray-600">{user.phone}</p>
            <p className="text-gray-600">{user.website}</p>
          </div>
  )
}

export default UserCard