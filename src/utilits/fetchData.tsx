import type { Post } from "../config/types";
import { BASE_URL } from "../config/constants";

export interface FetchParams {
  method: 'GET' | 'POST' | 'DELETE' | 'PUT';
  body?: BodyInit | null | undefined;
  headers?: HeadersInit | undefined;
}

export async function fetchData(
  url: string,
  obj: FetchParams, 
  setPostList: React.Dispatch<React.SetStateAction<Post[]>>, 
  setLoading: React.Dispatch<React.SetStateAction<boolean>>, 
  setError: React.Dispatch<React.SetStateAction<Error | null>>
): Promise<void> {
  setLoading(true);
  try {
    const response = await fetch(BASE_URL + url, obj);
    if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    if (response.status === 200) {
      const json = await response.json();
      setPostList(json);
    }
    setError(null);
  } catch (err) {
    console.log(err);
    setError(err instanceof Error ? err : new Error(String(err)));
  } finally {
    setLoading(false);
  }
};