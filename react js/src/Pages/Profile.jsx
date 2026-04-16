import React from 'react'

function Profile({ data }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center">

        <h1 className="text-2xl font-bold mb-4">Profile</h1>

        <div className="text-gray-700">
          <p className="mb-2"><b>Email:</b> {data?.email }</p>
        </div>

      </div>
    </div>
  )
}

export default Profile