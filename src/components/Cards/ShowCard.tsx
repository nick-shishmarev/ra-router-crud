import { useNavigate } from "react-router";
import type { CardProps } from "../../config/types";
import { defaultUser } from "../../config/constants";
import { useContext } from "react";
import { PostsContext } from "../../config/context";
import { fetchData, type FetchParams } from "../../utilits/fetchData";

export const ShowCard = (props: CardProps) => {
  const navigate = useNavigate();
  const { currentPost, setPostList, setLoading, setError } = useContext(PostsContext);
  const { setIsEditing } = props;

  const onDelete = () => {
    const url = `/posts/${currentPost?.id}`;
    const obj: FetchParams = {method: "DELETE"};

    fetchData(url, obj, setPostList, setLoading, setError);
    navigate('/posts');
  }

  if (!currentPost) {
    return <></>;
  }

  return (
    <div className="post-box">
      <div className="post__head">
        <img className="post__img" src={currentPost.img || defaultUser.img} alt="" />
        <div className="post__title">
          <div className="post__author">{currentPost.author}</div>
          <div className="post__position">
            <div className="post__position-name">{currentPost.position}</div>
            <div className="post__time">4 мин.</div>
          </div>
        </div>
        <div className="close_btn" onClick={() => navigate('/posts')}>&times;</div>
      </div>
      <div className="post__text">{currentPost.content}</div>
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
        <div className="filler"></div>
        <button className="act_btn" onClick={() => setIsEditing(true)}>
          Изменить
        </button>
        <button className="del_btn" onClick={onDelete}>
          Удалить
        </button>
      </div>
    </div>
  )
}