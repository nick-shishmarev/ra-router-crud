import type { CardProps } from "../../config/types";
import { defaultUser } from "../../config/constants";
import { useContext, useState } from "react";
import { PostsContext } from "../../config/context";
import { fetchData, type FetchParams } from "../../utilits/fetchData";

export const EditCard = (props: CardProps) => {
  const { author, position, content, img, setIsEditing } = props;
  const [text, setText] = useState(content);
  const { setCurrentPost, setPostList, setLoading, setError } = useContext(PostsContext);

  const onSave = () => {
    const post = {...props};
    post.content = text;
    const url = `/posts/${post.id}`;
    const obj: FetchParams = {
      method: "PUT", 
      body: JSON.stringify({id: post.id, content: post.content}),
      headers: {}
    };

    fetchData(url, obj, setPostList, setLoading, setError); 
    setCurrentPost(post);
    setIsEditing(false);
  }

  return (
    <div className="post-box">
      <div className="post__head">
        <img className="post__img" src={img || defaultUser.img} alt="" />
        <div className="post__title">
          <div className="post__author">{author}</div>
          <div className="post__position">
            <div className="post__position-name">{position}</div>
            <div className="post__time">4 мин.</div>
          </div>
        </div>
        <div className="close_btn" 
          onClick={() => {
            setIsEditing(false);
          }}
          >&times;</div>
      </div>
      <textarea className="post__text"
        rows={4}
        onChange={(e) => setText(e.target.value)}>
        {content}
      </textarea>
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
        <button className="act_btn" onClick={onSave}>
          Сохранить
        </button>
      </div>
    </div>
  )
}
