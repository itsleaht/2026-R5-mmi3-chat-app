import { useEffect } from "react"
import { useSocket } from "../../contexts/SocketContext"
import { UserJoin } from "../UserJoin"
import { useUserStore } from "../../store/userStore"
import { UserInfo } from "../UserInfo"

export const Topbar = () => {
    const setUser = useUserStore((state) => state.setUser)
    const user = useUserStore((state) => state.user)
    const socket = useSocket()

    useEffect(() => {
        socket.on('user_join', (data) => {
            setUser(data.user)
        })
        return () => {
            socket.off('user_join')
        }
    }, [socket])
    
    return (
        <div className="">
            <div className="flex flex-row gap-2">
                { user ?
                    <UserInfo user={user} /> 
                    : 
                    <UserJoin />
                }
            </div>
        </div>
    )
}