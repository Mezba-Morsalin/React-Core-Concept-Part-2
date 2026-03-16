import { use } from "react"

export default function DataFetch({ fetchUser }) {
    const users = use(fetchUser);
    return (
        <div  style={{
            boxShadow : "0 0 10px skyBlue",
            marginTop : "30px",
            padding : "20px 80px",
            borderRadius : "20px",
            textAlign : "left"
        }}>
            {
                users.map(user => {
                    const {name , company, address} = user;

                    return (
                        <div style={{
                            boxShadow : "0 0 10px skyBlue",
                            marginTop : "30px",
                            padding : "20px 80px",
                            borderRadius : "20px",
                            textAlign : "left"
                        }}>
                            <h2>Name : {name}</h2>
                            <h2>Company : {company.name}</h2>
                            <h2>Address : {address.city}</h2>
                        </div>
                    )
                })
            }
        </div>
    )
}
