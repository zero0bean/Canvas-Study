'use client'

import { useGetPosts } from "./useHooks";
import { useUserStore } from "./useUserStore"

export default function PostList() {
    const curUser = useUserStore(state=>state.curUser);
    const {data: posts, isPending, error} = useGetPosts(curUser?.id || null);

    if(isPending)return <>Load...</>
    if(error) return <>Error</>
    if(!posts) return <>No Posts...</>
    return(
        <>
            {posts.map(post=>
                <div key={post.id}>
                    <h5>{post.id} / {post.title}/ author: {curUser.name}</h5>
                    <p>{post.body.slice(50)}</p>
                </div>
            )}
        </>
    )
}