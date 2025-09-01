import React, { useState, useEffect } from 'react';
export default function User({ user }) {

  const { id, image, mail, name, title } = user;
  console.log("User-objekt:", user);

   const [likes, setLikes] = useState(0);
   const [showDetails, setShowDetails] = useState(true);

   useEffect(() => {
   console.log("Likes:", likes);
   if (likes === 10) alert("Du har nået 10 likes!");
   }, [likes]);
  
   return (
    <div className="user-card">

      <img src={image} alt={name}/>
      <h2>{name}</h2>

      <p>Likes: {likes}</p>
      <button onClick={() => setLikes(likes + 1)}>Like</button>
      <button onClick={() => setLikes(0)}>Reset likes</button>
      <button onClick={() => setShowDetails(!showDetails)}>{showDetails ? "Skjul" : "Vis"} detaljer</button>

      {showDetails && (
        <div>
          <p>Mail: {mail}</p>
          <p>{title}</p>
          <h2>{id}</h2>
        </div>
      )}
    </div>
  );
}

