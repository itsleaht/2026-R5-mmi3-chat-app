import { useEffect } from 'react'
import './App.css'
import { useSocket } from './contexts/SocketContext'
import { useUserStore } from './store/userStore'
import { UserList } from './components/UserList'
import { TypeMessage } from './components/TypeMessage'
import { useMessageStore } from './store/messageStore'
import { MessageList } from './components/MessageList'
import { Layout } from './components/Layout'
import { Topbar } from './components/Topbar'
import { UserConnect } from './components/UserConnect'

function App() {
  const socket = useSocket()
  const setUsers = useUserStore((state) => state.setUsers)
  const user = useUserStore((state) => state.user)
  const users = useUserStore((state) => state.users)
  const addMessage = useMessageStore((state) => state.addMessage)
  const setMessages = useMessageStore((state) => state.setMessages)
  const messages = useMessageStore((state) => state.messages)

  useEffect(() => {
    socket.on('user_list', (payload) => {
      setUsers(payload.list);
    })
    
    return () => {
      socket.off('user_list')
    }
  }, [socket])

  useEffect(() => {
    socket.emit('query_user_list');
  }, [socket])

  useEffect(() => {
    socket.on('message_list', (payload) => {
      setMessages(payload.list)
    })
  }, [socket])

  useEffect(() => {
    socket.emit('query_message_list');
  }, [socket])

  useEffect(() => {
    socket.on('receive_message', (payload) => {
      addMessage(payload.message)
    })

    return () => {
      socket.off('receive_message')
    }
  }, [socket])

  return (
    <Layout
      topBar={
        <Topbar>
          <UserConnect />
        </Topbar>
      }
      sideBar={
        <UserList userList={users} />
      }
      bottomBar={
        <TypeMessage disabled={user === undefined} />
      }>
        <MessageList messageList={messages} />
      </Layout>
  )
}

export default App