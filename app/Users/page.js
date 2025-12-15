import Link from "next/link"


const Users =async()=>{
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    const users = await res.json()
    return(
        <div>
            {users.map((el)=> <Link key={el.id} href={`/Users/${el.id}`}><h2>{el.name}</h2></Link>)}
        </div>
    )
}
export default Users