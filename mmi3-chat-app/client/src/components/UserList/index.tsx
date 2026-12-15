import type { User } from "../../../../types/events"

type UserListProps = {
    userList: User[]
}

function UserList({ userList }: UserListProps) {
    return (
        <div>
            <span>Liste des utilisateurs</span>
            <ul className="list">
                {userList.map((user) => (
                    <li className="list-row" key={user.id}>
                        {user.avatar ? 
                            <div>
                                <img className="size-10 rounded-box" alt="" src={user.avatar}/>
                            </div>
                            : <div className="size-10 rounded-box bg-amber-600"></div>
                        }
                        <div className="list-col-grow">
                            <div>{user.username}</div>
                            <div className="text-xs uppercase font-semibold opacity-60">{user.id}</div>
                        </div>
                    </li>
                ))}
            </ul>
            {userList.length === 0 && (
                <span className="text-sm">Aucun utilisateur</span>
            )}
        </div>
    )
}

export {
    UserList
}