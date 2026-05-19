import { useContext, useEffect } from 'react';
import { DisplayPost } from '../components/Cards/DisplayPost';
import type { Post } from '../config/types';
import { useNavigate } from 'react-router';
import { PostsContext } from '../config/context';
import { fetchData, type FetchParams } from '../utilits/fetchData';

export const HomePage = () => {
  const navigate = useNavigate();
  const { postList, loading, error, setPostList, setLoading, setError } = useContext(PostsContext);

  useEffect(() => {
    const url = '/posts';
    const obj: FetchParams = {method: "GET"};

    fetchData(url, obj, setPostList, setLoading, setError); 
  }, [setPostList, setLoading, setError])

  return (
    <>
      {loading && <div className="loader"></div>}
      {error && <div className="error_msg">Error: {error.message}</div>}
      <div className="head">
        <div className="filler"></div>
        <button className="act_btn"
          onClick={() => navigate('/posts/new')}
        >Создать пост</button>
      </div>
      {postList.map((post: Post) => <DisplayPost key={post.id} {...post} />)}
    </>
  )
}
