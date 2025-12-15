import Link from "next/link"

const LayoutUsers=({children})=>{
    return (
        <div><p>Layout Users</p>
        <ul>
          <Link href='/Users'><li>Users</li></Link>  
          <Link href='/Users/Product'><li>Products</li></Link>  
        </ul>
        {children}
        </div>
    )
}
export default LayoutUsers