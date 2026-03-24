"use client";
import { addUser } from "./action";
import { useActionState } from "react";

export default function From() {

    const [state, action, ispending] = useActionState(addUser,{});

    return (
        <form action={action}>
            <div>
                menu_name: <input type="text" name="menu_name" />
            </div>
            <div>
                price: <input type="text" name="price"/>
            </div>
            <div>
                category: <input type="text" name="category"/>
            </div>
            <button type="submit">Add</button>
        </form>
    );
}