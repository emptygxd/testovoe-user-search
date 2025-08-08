import "./userCard.css";
import mailPic from "../../../assets/icons/mail.png";
import phonePic from "../../../assets/icons/phone.png";
type Props = {
  name: string;
  phone: number;
  mail: string;
};

export const UserCard = ({ name, phone, mail }: Props) => {
  return (
    <div className="card__container">
      <h2 className="card__name">{name}</h2>
      <div className="card__description">
        <img src={phonePic} alt="" />
        <p>{phone}</p>
      </div>
      <div className="card__description">
        <img src={mailPic} alt="" />
        <p>{mail}</p>
      </div>
    </div>
  );
};
