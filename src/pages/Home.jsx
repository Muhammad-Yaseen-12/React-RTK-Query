import { useGetUsersQuery,useGetProductsQuery } from '../config/reducers/usersSlice'
function Home() {
  const { data: users, isLoading: usersLoading } = useGetUsersQuery()
  const { data: products, isLoading: productsLoading } = useGetProductsQuery()
    if (usersLoading||productsLoading) {
        return <h1>Loading...</h1>
    }
console.log(users);
console.log(products);

    return (
        <>
            <h1 style={{ textAlign: "center" }}>Home</h1>
            <ul>
                {users.map((users) => {
                    return (
                        <li key={users.id}>{users.username}</li>
                    )
                })}
            </ul>
            <ul>
                {products.map((products) => {
                    return (
                        <li key={products.id}>{products.title}</li>
                    )
                })}
            </ul>
        </>
    )
}

export default Home