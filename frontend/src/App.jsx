import react  from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import CreatePost from './pages/CreatePost';
import Feed from './pages/Feed';

const App = () => {
  return(
    <BrowserRouter>
    <h1>Enter Post Details</h1>
      <Routes>
        
        <Route path="/create-post"element={<CreatePost />} />
        <Route path="/Feed"element={<Feed />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App