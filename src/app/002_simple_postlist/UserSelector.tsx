'use client'

import { useGetUsers } from "./useHooks"
import { useUserStore } from "./useUserStore";

export default function UserSelector () {
    const curUser = useUserStore(state=>state.curUser)
    const setCurUser = useUserStore(state=>state.setCurUser)

    const {data: users, isPending, error} = useGetUsers();
    
    if(isPending) return <>Loading...</>
    if(!users) return <>No users...</>

    return (
        <>
            <h3>현재 유저 정보 : {curUser?.name || "선택되지 않음"}</h3>
            <hr/>
            <h3>유저 리스트</h3>
            <button onClick={()=>setCurUser({})}>선택된 유저 해제하기</button>
            {
                users.map(user=>(
                    <div key={user.id} 
                        style={{margin:4, padding:4, border:'1px solid black', cursor:'pointer'}}
                        onClick={()=>setCurUser(user)}
                    >
                        {user.name}
                    </div>
                ))
            }
        </>
    )
}