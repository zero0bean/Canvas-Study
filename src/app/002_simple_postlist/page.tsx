import UserSelector from "./UserSelector"
import PostList from './PostList'


export default function SimplePostList () {

    return (
        <div style={{textAlign:'center',padding:20, border:'1px solid blue',height:'90vh'}}>
            <h1>User Selector & Post List</h1>
            <UserSelector/>
            --------- --------- --------- --------- --------- ---------
            <PostList/>
        </div>
    )
}