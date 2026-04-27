import react, {useState, useEffect} from 'react';
import axios from 'axios';
const Feed = () => 
{
    const [posts, setposts] = useState([
        {
            _id: 1,
            image : "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cG9zdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
            caption: "A beautiful sunset over the mountains"
        }
    ]);
    useEffect(() => {
        //Fetch posts from backend and update the state
        axios.get("http://localhost:3000/posts")
        .then((response) => {
            console.log(response.data.posts);
            setposts(response.data.posts)
        })
    },[]);
    return(
        <section className='feed-section'>
            {posts.length > 0 ? (
                posts.filter(post=> post.image)
                .map((post) => (
                    <div key={post._id} className='post-card'>
                       {post.image && (
           <img src={post.image} alt={post.caption || "post"} />
          )}

<p>{post.caption}</p>
                    </div>
                ))
            ) : (
                <h1>No Post is available</h1>
            )}      
         </section>
    )
}
export default Feed;