import { useEffect, useState } from "react";

function UserCard({ user, onDelete }) {
  // Vis brugerens data her

  const [likes, setLikes] = useState(0);
     const [showDetails, setShowDetails] = useState(true);
  
     useEffect(() => {
     console.log("Likes:", likes);
     if (likes === 10) alert("Du har nået 10 likes!");
     }, [likes]);

  return (
    <div className="user-card">
      <img src={user.image} alt={user.name}/>
      <h2>{user.name}</h2>

      <p>Likes: {likes}</p>
      <button onClick={() => setLikes(likes + 1)}>Like</button>
      <button onClick={() => setLikes(0)}>Reset likes</button>
      <button onClick={() => setShowDetails(!showDetails)}>{showDetails ? "Skjul" : "Vis"} detaljer</button>

      {showDetails && (
        <div>
          <p>Mail: {user.mail}</p>
          <p>{user.title}</p>
          <h2>{user.id}</h2>
        </div>
      )}
      <button onClick={() => onDelete(user.id)}>Slet</button>
    </div>
  );
}
export default UserCard;