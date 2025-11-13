import { useEffect, useState } from "react"
import { getStats } from "./api/api.stats"
import type { Imessage, ImessageStats } from "./entities/message/message.model"

const Fetch = () => {
    const [posts, setPosts] = useState<Imessage[]>([])
    const [stats, setPosts] = useState<undefined | ImessageStats>(undefined)

    useEffect(()=>{
        const fetchPosts = async () => {
           setStats (await getStats())
        try{
const res = await fetch("https://kitek.ktkv.dev/feedback/api/messages")
if (!res.ok) throw new Error("HTTP error")
    const data: Imessage[] = await  res.json() 
//console.log(data)
setPosts(data)

        } catch (error){
        }
    }
    fetchPosts()
    }, [])
    return(
        <div className="container">
            {posts.map((el) =>(
                <h1>{el.content}</h1>
           ))}
           {stats && Object.entries(stats).map((el) => (
            <div>
            <span>{el[0]}:</span>
            <span>{el[1]}</span>
            </div>
))}
        </div>
    )
    
}
export default Fetch 