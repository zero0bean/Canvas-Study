import Link from 'next/link'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

const routes = [
    {
        href:'001_canvas',
        name:'001_canvas'
    },
    {
        href:'002_simple_postlist',
        name:'002_simple_postlist'
    }
]
export default function Home(){
    return (
        <>
            <QueryClientProvider client={queryClient}>
                <h1>Canvas Practice</h1>
                <ul>
                    {routes.map(route=>(
                        <li key={route.href}>
                            <Link href={route.href}>
                                {route.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </QueryClientProvider>                
        </>
    )
}