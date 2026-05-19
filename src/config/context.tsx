import { createContext } from "react";
import type { IPostsContext } from "./types";

const initialState: IPostsContext = {
  postList: [],
  currentPost: null,
  loading: false,
  error: null,
  setPostList: () => {},
  setCurrentPost: () => {},
  setLoading: () => {},
  setError: () => {},
};

export const PostsContext = createContext<IPostsContext>(initialState);
