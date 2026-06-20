\# Task Manager App



Fullstack task manager app built with React, Node.js and Express.



The app allows users to create, edit, delete, filter and search tasks.

Tasks are displayed in an endless animated carousel.



\## Tech Stack



\- React

\- Node.js

\- Express

\- CSS

\- In-memory data storage



\## Run Locally

http://localhost:4000



\### Backend



```bash

cd backend

npm install

npm run dev



\### Frontend


cd frontend

npm install

npm run dev



\### API Endpoints

GET    /api/tasks

POST   /api/tasks

PUT    /api/tasks/:id

DELETE /api/tasks/:id

PATCH  /api/tasks/:id/toggle

\### Model

{

&#x20; id: number,

&#x20; title: string,

&#x20; description: string,

&#x20; completed: boolean,

&#x20; createdAt: Date,

&#x20; priority: "low" | "medium" | "high"

}



\### Notes

Tasks are stored in memory, so data resets when the backend restarts.

The carousel was built with React and CSS, without external carousel libraries.

Search was added as a small bonus feature.

