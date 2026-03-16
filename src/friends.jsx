import { use } from "react"
import Friend from "./friend"
export default function Friends ({friends}) {
    const friendsData = use(friends)
    return (
        <div style={{
            boxShadow : "0 0 10px orange",
            marginTop : "30px",
            padding : "20px 80px",
            borderRadius : "20px",
            textAlign : "left"
        }}>
            {
                friendsData.map(friend => (
                    <Friend key={friend.id} friend = {friend}>Total Friend : {friend.length}</Friend>
                ))
            }
        </div>
    )
}