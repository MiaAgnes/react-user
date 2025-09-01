//import User from "./User";
import UserCard from "./UserCard";

    /*
    - Keys bruges af React til at holde styr på hvilke liste-elementer der er ændret, tilføjet eller slettet.
    - Uden stabile keys kan React komme til at genbruge de forkerte DOM-elementer, hvilket kan give mærkelige fejl.
    - Brug altid en unik og stabil værdi (fx user.id) som key.
    - Brug aldrig array index som key, fordi rækkefølgen kan ændre sig.
    */

function UserList({ users, onDelete }) {
  return (
    <>
      {users.map(user => <UserCard user={user} key={user.id} onDelete={onDelete}/>)}
    </>
  );
}
export default UserList;