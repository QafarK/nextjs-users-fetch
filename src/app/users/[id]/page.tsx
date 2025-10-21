import UserCard from '@/components/users/UserCard';
import React from 'react'

const UserDetails = async ({ params }: { params: { id: string } }) => {

  const userId = await params.id;
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
    const data = await res.json();

  return (
    <div className="w-full h-screen flex items-center justify-center">
          <UserCard user={data} />
    </div>
  )
}

export default UserDetails