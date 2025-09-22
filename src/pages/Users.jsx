import { useGetUsersQuery } from '../config/reducers/usersSlice'
function Users() {
    const { data, isLoading } = useGetUsersQuery()
    if (isLoading) {
        return <h1>Loading...</h1>
    }

    console.log(isLoading);
    console.log(data);
    return (
        <>
            <h1 style={{ textAlign: "center" }}>Users</h1>
            <ul>
                {data.map((users) => {
                    return (
                        <li key={users.id}>{users.username}</li>
                    )
                })}
            </ul>
        </>
    )
}

export default Users