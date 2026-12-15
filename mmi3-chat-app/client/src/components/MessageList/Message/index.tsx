import type { Message as MessageType } from "../../../../../types/events"
import { useUserStore } from "../../../store/userStore"

type MessageProps = {
    message: MessageType
}

export const Message = (props: MessageProps) => {
    const { message } = props
    const user = useUserStore((state) => state.getUserById(message.userId))

    return (
        <div>
            {user ? user.username : (
                <span>Unknown User</span>
            )}
            { message.timestamp } - 
            { message.content }
        </div>
    )
}
