'use client'
import { useUser } from "./useHooks";
import { useUserStore } from "./useUserStore";

export default function UserSelector(){
    const curUser = useUserStore((state: any)=>state.selectedUser)
    const setSelectedUser = useUserStore((state: any)=>state.setSelectedUser)
    const {data: users, isPending, error} = useUser();

    if (isPending) return <>Loading...</>
    if (error) return <> Error : {error}</>
    if (!users) return <> No Users..</>

    return (
        <>
            {/* <h3>{JSON.stringify(curUser)}</h3> */}
            <h3>아이디: {curUser?.id}, 이름: {curUser?.name}</h3>
            <br/>
            <ul>
                {users.map(user=>(
                    <li>
                        {/* {JSON.stringify(user)} */}
                        <button onClick={()=>setSelectedUser(user)}>
                            {user.name}
                        </button>
                    </li>
                ))}
            </ul>
        </>
    )
}