type UserInfoProps = {
    user: {
        id: string
        username: string
    }
}


export const UserInfo = ({ user }: UserInfoProps) => {
    return (
        <span>{user.id} {user.username}</span>
    )
}