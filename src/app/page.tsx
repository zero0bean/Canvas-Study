import Link from 'next/link'
export default function Home(){
    return (
        <>
            <h1>Canvas Practice</h1>
            <ul>
                <li>
                    <Link href='001_canvas'>001_canvas</Link>
                </li>
                <li>
                    <Link href='002_reactquery_zustand'>002_reactquery_zustand</Link>
                </li>
            </ul>
                
        </>
    )
}