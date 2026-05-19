export interface Post {
  id?: number | undefined;
  content?: string;
  author?: string;
  position?: string;
  created?: number;
  img?: string;
}

export interface CardProps extends Post{
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface IPostsContext {
  postList: Post[];
  currentPost: Post | null;
  loading: boolean;
  error: Error | null;
  setPostList: React.Dispatch<React.SetStateAction<Post[]>>;
  setCurrentPost: React.Dispatch<React.SetStateAction<Post | null>>;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  setError: React.Dispatch<React.SetStateAction<Error | null>>;
}
