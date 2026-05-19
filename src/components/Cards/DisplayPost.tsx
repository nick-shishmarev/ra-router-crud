import type { Post } from '../../config/types';
import { defaultUser } from '../../config/constants';
import { useContext } from 'react';
import { PostsContext } from '../../config/context';
import { useNavigate } from 'react-router';

export const DisplayPost = (props: Post) => {
  const navigate = useNavigate();
  const { setCurrentPost } = useContext(PostsContext);
  const post: Post = props;
  // const timePost = Math.round((Date.now() - post.created!) / 60000);
  const timePost = Math.round((new Date().getTime() - post.created!) / 60000);
  return (
    <div className="post-box"
      onClick={(e: React.MouseEvent<HTMLDivElement>) => {
        const target = e.target as Element;
        if (target.className.includes('input')) return;
        setCurrentPost(post);
        navigate(`/posts/${post.id}`);
      }}
    >
      <div className="post__head">
        <img className="post__img" src={post.img || defaultUser.img} alt="" />
        <div className="post__title">
          <div className="post__author">{post.author}</div>
          <div className="post__position">
            <div className="post__position-name">{post.position}</div>
            <div className="post__time">{timePost} мин.</div>
          </div>
        </div>
      </div>
      <div className="post__text">{post.content}</div>
      <div className="post__action">
        <div className="block">
          <img className="icon" src="../assets/thumb-up.svg" />
          <div className="post__like">Нравится</div>
        </div>
        <div className="block">
          <img className="icon" src="../assets/comments.svg" />
          <div className="post__comment">Коментировать</div>
        </div>
      </div>
      <div className="post__foot">
        <img className="post__foot-img" src={post.img || defaultUser.img} alt="" />
        <div className="post__foot-comment">
          <input className="post__foot-comment-input" type="text" placeholder="Напишите комментарий" />
          <img className="icon" src="../assets/smile.svg" />
          <img className="icon" src="../assets/camera.svg" />
          <img className="icon" src="../assets/gif.svg" />
          <img className="icon" src="../assets/image.svg" />
        </div>
      </div>
    </div>
  )
}
