import { useState } from "react"
import { useSocket } from "../../contexts/SocketContext"
import { Button } from "../Button"
import type { Message } from "../../../../types/events"

type TypeMessageProps = {
    disabled?: boolean
}

const EMOJI_LIST = ['✨', '#', '💖', '😀', '😂', '😎', '🤔', '🙃', '🥳', '😢']

function TypeMessage({
    disabled
}: TypeMessageProps) {
    const socket = useSocket()
    const [content, setContent] = useState("")

    const onSendMessage = (content: string, type: Message['type']) => {
        socket.emit('send_message', {
            message: {
                type: type,
                content: content
            }
        })
        setContent('')
    }

    return (
        <>
            <fieldset className="fieldset">
                <legend className="fieldset-legend">Message</legend>
                <textarea className="textarea h-24 w-full" placeholder="Votre message" onInput={(e) => setContent(e.currentTarget.value)} disabled={disabled} value={content}></textarea>
                <Button onClick={() => onSendMessage(content, 'text')}>Envoyer</Button>
            </fieldset>
            {EMOJI_LIST.map((emoji) => (
                <button key={emoji} className="btn" disabled={disabled} onClick={() => onSendMessage(emoji, 'emoji')}>{emoji}</button>
            ))}
        </>
    )
}

export {
    TypeMessage
}