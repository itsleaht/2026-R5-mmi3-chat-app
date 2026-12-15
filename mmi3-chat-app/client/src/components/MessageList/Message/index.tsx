import type { Message as MessageType } from "../../../../../types/events"
import { useUserStore } from "../../../store/userStore"
import { MessageContent } from "./MessageContent"

type MessageProps = {
    message: MessageType
}

export const Message = (props: MessageProps) => {
    const { message } = props
    const user = useUserStore((state) => state.getUserById(message.userId))
    const timestamp = new Date(parseInt(message.timestamp)).toLocaleString()

    console.log({message})
    return (
        <div className="flex flex-col gap-1 p-2 border-b border-gray-300">
            {user ? user.username : (
                <span>Unknown User</span>
            )}
            <div>
                <MessageContent content={message.content} type={message.type} />
                
            </div>
            <span className="text-sm opacity-50">{ timestamp }</span>
        </div>
    )
}
