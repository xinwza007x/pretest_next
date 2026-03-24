import z from "zod";
import From from "@/components/From";
import DeleteButton from "@/components/deleteButton";
import { updateUser } from "@/components/action";

const validData = z.object({
  id: z.string(),
  menu_name: z.string(),
  price: z.string(),
  category: z.string()
});

const ArrayValidData = z.array(validData)

export default async function HOME() {

  const rawdata = await fetch("http://localhost:4000/data");
  const jsondata = await rawdata.json();
  const data = ArrayValidData.parse(jsondata);



  return (
    <div>
      <From />
      {/* {data[0].username}
      <hr />
      {data[0].password} */}
      {data.map((data, index) => (
        <li key={data.id}>
          <div>{index}: {data.menu_name}</div>
          <div><DeleteButton id={data.id}/></div>
        </li>))}
      <button onClick={updateUser}>Update test</button>
    </div>
  )
}