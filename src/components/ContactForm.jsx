import { useDispatch } from "react-redux";
import { addContact } from "../redux/actions";

export const ContactForm = () => {
  const dispatch = useDispatch();
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const number = e.target.number.value;


    dispatch(addContact(name, number));
    e.target.reset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" required />
      <input name="number" placeholder="Phone" required />
      <button type="submit">Додати контакт</button>
    </form>
  );
};
