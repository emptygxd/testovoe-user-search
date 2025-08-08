import { USERS } from "../../data/users";
import { UserCard } from "./components/userCard";
import "./searchUser.css";

export const SearchUser = () => {
  return (
    <div className="cards__container">
      {USERS.map((user) => (
        <UserCard
          key={user.id}
          name={user.name}
          phone={user.phone}
          mail={user.mail}
        />
      ))}
    </div>
  );
};
