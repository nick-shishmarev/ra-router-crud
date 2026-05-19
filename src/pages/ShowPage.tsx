import { useContext, useState } from "react";
import { PostsContext } from "../config/context";
import { ShowCard } from "../components/Cards/ShowCard";
import { EditCard } from "../components/Cards/EditCard";

export const ShowPage = () => {
  const [ isEditing, setIsEditing ] = useState<boolean>(false);
  
  const { currentPost } = useContext(PostsContext);

  return (
    <>
      {isEditing 
      ? <EditCard {...{...currentPost, setIsEditing}} /> 
      : <ShowCard {...{...currentPost, setIsEditing}} />}
    </>
  )
}
