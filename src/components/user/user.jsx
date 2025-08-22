import React from 'react'
import { useParams } from 'react-router-dom'//this hook is used to access the dynamic parameters from the URL

function User() {
    const { userid } = useParams()//useParams hook returns an object of key/value pairs of the dynamic parameters from the URL. Here, userid is the dynamic parameter in the URL

    return (
        <div className='text-center bg-gray-600 text-white p-5 rounded-lg shadow-lg text-3xl lg:text-4xl'>
            user: {userid}
        </div>
    )
}
export default User