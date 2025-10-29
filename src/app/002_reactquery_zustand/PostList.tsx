'use client'

import { usePost } from "./useHooks"
import { useUserStore } from "./useUserStore"

export default function PostList(){
    const curUser = useUserStore((state:any)=>state.selectedUser)
    const {data: posts, isPending, error} = usePost(curUser?.id)

    if (isPending) return <>Loading...</>
    if (error) return <> Error : {error}</>
    if (!posts) return <> No Posts..</>

    return(
        <>
            {/* {JSON.stringify(posts)} */}
            {posts.map(post=>{
                return <div style={{border:'1px solid blue'}}>
                    <h3>
                        {post.title}
                    </h3>
                    <p>{post.body.slice(100)}</p>
                </div>

            })}
            
        </>
    )
}