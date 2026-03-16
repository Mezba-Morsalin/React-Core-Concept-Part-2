import { use } from "react"

export default function Users ({fetchUsers}) {
    const user = use(fetchUsers)
    return (
        <div style={{
            boxShadow : "0 0 10px cyan",
            marginTop : "30px",
            padding : "20px 80px",
            borderRadius : "20px",
            textAlign : "left"
        }}>
            <h2>Users : {user.length}</h2>
        </div>
    )
}