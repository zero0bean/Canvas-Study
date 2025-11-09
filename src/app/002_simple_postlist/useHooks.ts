import { useQuery } from '@tanstack/react-query'

const SERVER_URL = 'https://jsonplaceholder.typicode.com'

const fetchUser = async () =>{
    const response = await fetch(`${SERVER_URL}/users`)
    if(!response.ok) throw Error('fetch user failed');
    const users = await response.json();
    return users
}

export const useGetUsers = () =>{
    return useQuery({
        queryKey:['users'],
        queryFn: fetchUser,
        staleTime: 5 * 60 * 1000 // 5분 
    })
}

const fetchPosts = async (id=null) =>{
    const params = id ? `?userId=${id}`: ``
    const url = `${SERVER_URL}/posts${params}`
    const response = await fetch(url)
    if(!response.ok) throw Error('fetch posts failed')
    const posts = await response.json()
    return posts;
}

export const useGetPosts = (id =null)=>{
    return useQuery({
        queryKey: ['posts',id],
        queryFn : () => fetchPosts(id),
        staleTime: 5 * 60 * 1000
    })
}