import { useNavigate } from 'react-router';
import { defaultUser } from '../config/constants';
import { useContext, useState } from 'react';
import { fetchData, type FetchParams } from '../utilits/fetchData';
import { PostsContext } from '../config/context';

export const NewPage = () => {
  const navigate = useNavigate();
  const [text, setText] = useState('');
  const { setPostList, setLoading, setError } = useContext(PostsContext);
  const post = {
    id: 0,
    author: defaultUser.name,
    img: defaultUser.img,
    position: defaultUser.position,
  };

  const onAdd = () => {
    if (text === '') return;
    const url = `/posts`;
    const obj: FetchParams = {
      method: "POST", 
      body: JSON.stringify({...post, content: text}),
      headers: {}
    };

    fetchData(url, obj, setPostList, setLoading, setError); 
    navigate('/posts');
  }

  return (
    <>
    <div className="new__post-box">
      <div className="post__head">
        <div className="block">
          <img src="/assets/pencil.svg" alt="" className="icon" />
          <div>Публикация</div>
        </div>
        <div className="block">
          <img src="/assets/photo-camera.svg" alt="" className="icon" />
          <div>Фото/Видео</div>
        </div>
        <div className="block">
          <img src="/assets/video-camera.svg" alt="" className="icon" />
          <div>Прямой эфир</div>
        </div>
        <div className="block">
          <img src="/assets/3-dots.svg" alt="" className="icon" />
          <div>Ещё</div>
        </div>
        <div className="close_btn" onClick={() => navigate('/posts')}>&times;</div>
      </div>
      <textarea className="post__text"
        placeholder='Введите текст'
        rows={4}
        onChange={(e) => setText(e.target.value)}>
        {text}
      </textarea>
      <div className="post__foot">
        <div className="filler"></div>
        <button className="act_btn"
          onClick={onAdd}
        >
          Опубликовать
        </button>
      </div>
    </div>
    </>
  )
}