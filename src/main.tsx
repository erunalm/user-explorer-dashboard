import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
{
  /* The following line can be included in your src/index.js or App.js file */
}
import 'bootstrap/dist/css/bootstrap.min.css';

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import  {Root, UsersPage, HomePage, UserDetail, userDetailLoader, UserPosts, Post, Comments, commentLoader, Albums, Album, Photos, LikedPhotos}  from './routes';
import { usersLoader } from './routes/users';
import { ErrorBoundary } from './routes/errorpage';



// import { UserDetail } from './routes/user';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Root/>, 
    errorElement: <ErrorBoundary /> ,
    children: [
   {
    errorElement: <ErrorBoundary /> ,
      children: [
        {
          index: true,
          element: <HomePage />,
          loader: usersLoader,
        },

        {
          path: "/users",
          children: [
            {
              index: true,
              element: <UsersPage />,
              loader: usersLoader,
            },
            {
              path: ":userId",
              element: <UserDetail /> ,
              loader: userDetailLoader,

            children: [
              {
                path: "posts",
                element: <UserPosts/>,
            
               children: [
                {
                  path: ":postId",
                  element: <Post/> ,
                children: [
                  {
                    path: "comments",
                    element: <Comments/>,
                    loader: commentLoader,  
                  }
                ]
                }
                
               ]
              },
              {
                path: "albums",
                element: <Albums />,
                children: [
                  {
                    path: ":albumId",
                    element: <Album />,
                    children: [
                      {
                        path: "photos",
                        element: <Photos /> , 
                      }
                    ]
                  }
                ]
              },

              {
                path: "liked",
                element: <LikedPhotos />,
              },
              ],
                
              }
            ],
            }
          ]
        }
      ]
    } 
    ]
   
  ,

);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
     <RouterProvider router={router} />
  </StrictMode>,
)
