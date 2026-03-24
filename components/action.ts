"use server"

import { revalidatePath } from "next/cache"

export const addUser = async (prevState: unknown, formData: FormData) => {
    const menu_name = formData.get("menu_name");
    const price = formData.get("price");
    const category = formData.get("category");

    const mockdata = {
        menu_name,
        price,
        category
    }
    // const rep = 
    await fetch("http://localhost:4000/data", {
        method: "POST",
        body: JSON.stringify(mockdata)
    })
    revalidatePath("/");
}

export const deleteUser = async (Id: string) => {
    const mockId = Id;

    await fetch(`http://localhost:4000/data/${mockId}`, {
        method: "DELETE"
    })
    revalidatePath("/");
}

export const updateUser = async (prevState: unknown, formData: FormData) => {
    const menu_name = formData.get("menu_name");
    const price = formData.get("price");
    const category = formData.get("category");
    const id = formData.get("id");

    const mockdata = {
        menu_name,
        price,
        category
    }
    const mockId = id;

    await fetch(`http://localhost:4000/data/${mockId}`, {
        method: "PUT",
        body: JSON.stringify(mockdata)
    })
    revalidatePath("/")
}