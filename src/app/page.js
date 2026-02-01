"use client"

import React, { useState } from "react"

export default function Page() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [users, setUsers] = useState([])
  const [editId, setEditId] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!name || !email) return

    if (editId !== null) {
      // UPDATE
      const updatedUsers = users.map((user, index) =>
        index === editId ? { name, email } : user
      )
      setUsers(updatedUsers)
      setEditId(null)
    } else {
      // CREATE
      setUsers([...users, { name, email }])
    }

    setName("")
    setEmail("")
  }

  const handleEdit = (index) => {
    setName(users[index].name)
    setEmail(users[index].email)
    setEditId(index)
  }

  const handleDelete = (index) => {
    setUsers(users.filter((_, i) => i !== index))
  }

  return (
    <section className="p-10">
      <div className="w-1/2 mx-auto p-6 shadow rounded">
        <h2 className="text-xl font-bold mb-4 text-center">
          Simple CRUD (Single File)
        </h2>

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          <div className="flex gap-3 mb-4">
            <input
              className="border p-2 w-full"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              className="border p-2 w-full"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button className="bg-amber-600 text-white px-4 rounded">
              {editId !== null ? "Update" : "Send"}
            </button>
          </div>
        </form>

        {/* TABLE */}
        {users.length > 0 && (
          <table className="w-full border mt-4">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">Name</th>
                <th className="border p-2">Email</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr key={index}>
                  <td className="border p-2">{user.name}</td>
                  <td className="border p-2">{user.email}</td>
                  <td className="border p-2 space-x-2">
                    <button
                      onClick={() => handleEdit(index)}
                      className="bg-blue-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(index)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  )
}