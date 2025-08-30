import React from 'react'

type User = {
  id: number
  firstName: string
  lastName: string
  email: string
};

async function fetchUsers(): Promise<User[]> {
  const res = await fetch('https://dummyjson.com/FF', { next: { revalidate: 60 } })
  if (!res.ok) {
    throw new Error('Failed to fetch users')
  }
  const data = await res.json()
  return data.users as User[]
}

async function Page() {
  const users = await fetchUsers()

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Users</h1>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {users.map((user) => (
          <li key={user.id} className="rounded-lg border border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-slate-800 shadow-sm">
            <p className="text-lg font-medium text-gray-900 dark:text-white">{user.firstName} {user.lastName}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">{user.email}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Page


