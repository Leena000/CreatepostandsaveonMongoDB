import react from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';

const CreatePost = () =>
{
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        axios.post("http://localhost:3000/create-post", formData)
        .then((res) => {
            navigate("/feed");
            console.log(res.data);
            alert("Post created sucessfully");
        })

    }
return(
    <section className='create-post-section'>
        <form onSubmit={handleSubmit}>
            <input type="file" name="Image" accept="image/*"/>
            <input type="text" name="caption" placeholder="Enter Caption"required />
            <button type="submit">Submit</button>
        </form>

    </section>
)
}
export default CreatePost;