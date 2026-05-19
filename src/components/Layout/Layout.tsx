import { Outlet, useNavigate } from 'react-router'
import { useEffect, useState } from 'react';
import type { Post } from '../../config/types';
import { PostsContext } from "../../config/context";

export default function Layout() {
  const navigate = useNavigate();

  const [postList, setPostList] = useState<Post[]>([]);
  const [currentPost, setCurrentPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    navigate('/posts');
  }, [navigate])  

  return (
    <PostsContext.Provider value={ {
      postList, 
      currentPost, 
      loading,
      error,
      setPostList, 
      setCurrentPost, 
      setLoading,
      setError

    } }>
      <div className='container'>
        <div className="main">
            <Outlet />
        </div>
      </div>
    </PostsContext.Provider>
  )
}
