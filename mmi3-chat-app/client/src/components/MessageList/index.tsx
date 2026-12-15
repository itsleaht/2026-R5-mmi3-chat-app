import type { Message as MessageType } from "../../../../types/events"
import { Message } from "./Message"

type MessageListProps = {
    messageList: MessageType[]
}

function MessageList({ messageList }: MessageListProps) {
    return (
        <div>
            { messageList.map((message) => (
                <Message key={message.id} message={message} />
            )) }
        </div>
    )
}

export {
    MessageList
}