import { use } from "react"
import DisplayData from "./DisplayData"
export default function ShowData ({data}){
    const users = use(data)
    return(
        <>
           {
            users.map(user => <DisplayData key={user.id} user={user}></DisplayData>)
           }
        </>
    )
}