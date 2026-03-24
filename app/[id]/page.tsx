import UpdateForm from "@/components/updateForm";
import z from "zod";

const validData = z.object({
  id: z.string(),
  menu_name: z.string(),
  price: z.string(),
  category: z.string()
});

export default async function Page({
    params
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const rawdata = await fetch(`http://localhost:4000/menus/${id}`);
    const jsondata = await rawdata.json();
    const validjsonData = validData.parse(jsondata);

    return (
        <>
            <UpdateForm 
                menu_name={validjsonData.menu_name} 
                id={validjsonData.id} 
                price={validjsonData.price}
                category={validjsonData.category}
            />
        </>
    );
}