import React from 'react'

const Card = (props) => {
  return (
    <div className="min-h-screen w-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {props.data.map((user, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-md overflow-hidden">

           
            <div className="w-full h-40">
              <img src={user.coverImage} className="object-cover w-full h-full" />

            </div>

           
            <div className="relative text-center px-8 pt-8 pb-8">

              {/* Avatar */}
              <img
                src={user.profileImage}
                className="w-20 h-20 rounded-full border-4 border-white absolute left-1/2 -top-10 -translate-x-1/2"
              />

              <div className="mt-12">
                <h3 className="font-semibold text-lg">{user.fullName}</h3>
                <p className="text-sm text-gray-500">{user.title}</p>

                <p className="text-sm text-gray-400 mt-2">
                  Lifestyle coach and photographer delivering best images online
                </p>
              </div>
              <div className="flex justify-around mt-6 text-center">
                <div>
                  <p className="font-semibold">{user.postCount}</p>
                  <p className="text-xs text-gray-400">Media</p>
                </div>
                <div>
                  <p className="font-semibold">{user.likesCount}</p>
                  <p className="text-xs text-gray-400">Followers</p>
                </div>
                <div>
                  <p className="font-semibold">{user.viewsCount}</p>
                  <p className="text-xs text-gray-400">Views</p>
                </div>
              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  )
}

export default Card
