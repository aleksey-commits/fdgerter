import type { ImessageStats } from "../entities/message/message.model"


export const getStats: () => Promise<ImessageStats | undefined> = async () => {
try{
    const res = await fetch("https://kitek.ktkv.dev/feedback/api/stats")
    if (!res.ok) throw new Error("HTTP error")
    const data = await  res.json()
console.log(data)
} catch (error){
    console.error(error)
    return undefined

}
}
