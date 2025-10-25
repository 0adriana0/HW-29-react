import { nanoid } from "@reduxjs/toolkit";

export const addContact = (name, number) => {
    return {
        type: "contacts/addContact",
        payload: {
            id: nanoid(),
            name,
            number,
        },
    }
};

export const deleteContact = (contactsId) => {
    return {
        type: "contacts/deleteContact",
        payload: contactsId,
    }
}

export const changeFilter = (filter) => {
    return {
        type: "contacts/changeFilter",
        payload: filter,
    }
};

