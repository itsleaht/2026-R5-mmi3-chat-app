import { MessageEmojiContent } from "./MessageEmojiContent"
import { MessageTextContent } from "./MessageTextContent"

export type MessageContentProps = {
    content: string,
    type: 'emoji' | 'text' | 'gif'
}

export const MessageContent = ({ content, type }: MessageContentProps) => {
    switch(type) {
        case 'emoji':
            return <MessageEmojiContent content={content} />
        case 'text':
        default:
            return <MessageTextContent content={content} />
    }
}