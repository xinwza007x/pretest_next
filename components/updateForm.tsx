"use client";

import { ChangeEvent, useActionState, useState } from "react";
import { updateUser } from "./action";

type FormType = {
    id: string;
    menu_name: string;
    price: string;
    category: string;
}

export default function UpdateForm({
    id,
    menu_name,
    price,
    category
}: FormType) 
{
    const [form,setform] = useState<FormType>({
        id,
        menu_name,
        price,
        category
    })

    const [state, action, ispending] = useActionState(updateUser,{});

    const handleOnchange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setform(prev => ({
            ...prev,
            [name]: value
        }))
    }

    return (
        <form action={action}>
            <input type="hidden" value={form.id} name="id"/>
            <div>
                menu_name:
                <input type="text" value={form.menu_name} onChange={handleOnchange} name="menu_name"/>
            </div>
            <div>
                price:
                <input type="text" value={form.price} onChange={handleOnchange} name="price"/>
            </div>
            <div>
                category:
                <input type="text" value={form.category} onChange={handleOnchange} name="category"/>
            </div>
            <button type="submit">Sumbit</button>
        </form>
    );
}