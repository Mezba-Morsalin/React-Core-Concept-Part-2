export default function Friend ({friend}) {
    const {name, email, phone, website} = friend
    return (
        <div style={{
            boxShadow : "0 0 10px orange",
            marginTop : "30px",
            padding : "20px 80px",
            borderRadius : "20px",
            textAlign : "left"
        }}>
            <h2>Name : {name}</h2>
            <h2>Email : {email}</h2>
            <h2>Phone Number : {phone}</h2>
            <h2>Website : {website}</h2>
        </div>
    )
}