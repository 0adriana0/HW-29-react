import { useDispatch, useSelector } from "react-redux";
import { deleteContact } from "../redux/actions";

export const ContactList = () => {
    const dispatch = useDispatch();
    const contacts = useSelector(state => state.contacts);
    const filter = useSelector(state => state.filter);
    
    const filterContacts = contacts.filter(contact =>
        contact.name.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <ul>
            {filterContacts.map(contact => (
                <li key={contact.id}>
                    {contact.name}: {contact.number}
                    <button onClick={() => dispatch(deleteContact(contact.id))}>Видалити</button>
                </li>
            ))}
        </ul>
    );
};
