import { useState } from "react"
import { useSocket } from "../../contexts/SocketContext"
import { Button } from "../Button"

type TypeMessageProps = {
    disabled?: boolean
}

function TypeMessage({
    disabled
}: TypeMessageProps) {
    const socket = useSocket()
    const [content, setContent] = useState("")

    return (
        <>
            <fieldset className="fieldset">
                <legend className="fieldset-legend">Message</legend>
                <textarea className="textarea h-24 w-full" placeholder="Votre message" onInput={(e) => setContent(e.currentTarget.value)} disabled={disabled} value={content}></textarea>
                <Button onClick={() => {
                    socket.emit('send_message', {
                        message: {
                            type: 'text',
                            content: content
                        }
                    })
                    setContent('')
                }}>Envoyer</Button>
            </fieldset>
            <button className="btn" disabled={disabled}>✨</button>
            <button className="btn" disabled={disabled}>🎃</button>
        </>
    )
}

export {
    TypeMessage
}