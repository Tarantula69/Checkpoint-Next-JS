const Profil=async({params})=>{
    const {id}= await params
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    const user = await res.json()
    return(
        <div>
            <p>Profil</p>
            <p>{user.name}</p>
            <p>{user.email}</p>
        </div>
    )
}
export default Profil