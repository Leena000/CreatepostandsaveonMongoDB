# BackendCloud – Post Feed Application

A full-stack web application that allows users to create and view posts with image URLs and captions.  
Built using React for the frontend and Node.js with Express for the backend. MongoDB is used to store post data including image URLs and captions.

---

## Features

- Create posts with image URL and caption
- Store post data in MongoDB
- Display posts in a structured feed layout
- Fetch data from backend API
- Clean and responsive UI
- Hover effects for better user experience

---

## Tech Stack

### Frontend
- React.js
- Axios
- CSS (Flexbox)

### Backend
- Node.js
- Express.js

### Database
- MongoDB (stores image URLs and captions)

---

## Project Structure

backendCloud/
│
├── backend/
│   ├── src/
│   │   ├── db/
│   │   ├── models/
│   │   ├── services/
│   │   └── app.js
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Feed.jsx
│   │   │   └── CreatePost.jsx
│   │   ├── App.jsx
│   │   └── index.css
│   └── main.jsx
│
└── README.md

---

## Installation & Setup

### 1. Clone the repository
git clone https://github.com/your-username/backendCloud.git  
cd backendCloud

---

### 2. Start Backend
cd backend  
npm install  
node server.js  

Backend runs on: http://localhost:3000

---

### 3. Start Frontend
cd frontend  
npm install  
npm run dev  

Frontend runs on: http://localhost:5173

---

## API Endpoints

GET /posts  
Fetch all posts from MongoDB

POST /posts  
Create a new post and store it in MongoDB

---

## Example Response

{
  "posts": [
    {
      "_id": "1",
      "image": "https://example.com/image.jpg",
      "caption": "Beautiful view"
    }
  ]
}

---

## Future Improvements

- Add like and comment functionality
- User authentication (login/signup)
- Image upload support (cloud storage like Cloudinary)
- Improve mobile responsiveness
- Add search and filtering

---

## Author

Leena Patil  
Calgary, Canada  
GitHub: https://github.com/Leena000

---

## Note

Replace the repository link with your actual GitHub URL before uploading.
