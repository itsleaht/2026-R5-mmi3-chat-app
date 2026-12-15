type TopbarProps = {
    children?: React.ReactNode
}

export const Topbar = ({ children }: TopbarProps) => {
    return (
        <div className="flex flex-row items-center justify-between bg-gray-800 text-white p-4">
            <h1>My chat app</h1>
            <div className="flex flex-row gap-2">
               { children }
            </div>
        </div>
    )
}