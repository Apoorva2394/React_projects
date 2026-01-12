import React from 'react'
import Card from './components/Card'


function App() {
  const users = [
    {
      fullName: "Tony Stark",
      title: "Iron Man",
      profileImage: "https://picsum.photos/seed/ironman/200",
      coverImage: "https://picsum.photos/seed/ironman-cover/600/400",
      likesCount: 15420,
      postCount: 342,
      viewsCount: 982340,
      followed: true,
    },
    {
      fullName: "Steve Rogers",
      title: "Captain America",
      profileImage: "https://picsum.photos/seed/captain/200",
      coverImage: "https://picsum.photos/seed/captain-cover/600/400",
      likesCount: 13210,
      postCount: 290,
      viewsCount: 875120,
      followed: false,
    },
    {
      fullName: "Thor Odinson",
      title: "God of Thunder",
      profileImage: "https://picsum.photos/seed/thor/200",
      coverImage: "https://picsum.photos/seed/thor-cover/600/400",
      likesCount: 18900,
      postCount: 410,
      viewsCount: 1123450,
      followed: true,
    },
    {
      fullName: "Bruce Banner",
      title: "Hulk",
      profileImage: "https://picsum.photos/seed/hulk/200",
      coverImage: "https://picsum.photos/seed/hulk-cover/600/400",
      likesCount: 10120,
      postCount: 180,
      viewsCount: 643210,
      followed: false,
    },
    {
      fullName: "Natasha Romanoff",
      title: "Black Widow",
      profileImage: "https://picsum.photos/seed/widow/200",
      coverImage: "https://picsum.photos/seed/widow-cover/600/400",
      likesCount: 14500,
      postCount: 260,
      viewsCount: 812900,
      followed: true,
    },
    {
      fullName: "Peter Parker",
      title: "Spider-Man",
      profileImage: "https://picsum.photos/seed/spiderman/200",
      coverImage: "https://picsum.photos/seed/spiderman-cover/600/400",
      likesCount: 22010,
      postCount: 500,
      viewsCount: 1452300,
      followed: true,
    },
    {
      fullName: "T'Challa",
      title: "Black Panther",
      profileImage: "https://picsum.photos/seed/panther/200",
      coverImage: "https://picsum.photos/seed/panther-cover/600/400",
      likesCount: 17890,
      postCount: 320,
      viewsCount: 998430,
      followed: false,
    },
    {
      fullName: "Wanda Maximoff",
      title: "Scarlet Witch",
      profileImage: "https://picsum.photos/seed/scarlet/200",
      coverImage: "https://picsum.photos/seed/scarlet-cover/600/400",
      likesCount: 16540,
      postCount: 275,
      viewsCount: 921300,
      followed: true,
    },
    {
      fullName: "Stephen Strange",
      title: "Doctor Strange",
      profileImage: "https://picsum.photos/seed/strange/200",
      coverImage: "https://picsum.photos/seed/strange-cover/600/400",
      likesCount: 14320,
      postCount: 240,
      viewsCount: 845900,
      followed: false,
    },
  ];
  
  
  return (
   <Card data={users} />
  )
}

export default App
