import { POST_KEY } from "@/constants/constants";

export function savePost(post) {
  localStorage.setItem(POST_KEY, JSON.stringify(post));
}
export function loadPosts() {
  try {
    return JSON.parse(localStorage.getItem(POST_KEY) || []);
  } catch {
    return [];
  }
}
export function editPost(postId, updatedData) {
  const posts = loadPosts();
  const newPosts = posts.map((post) => {
    if (post.id === postId) {
      return {
        ...post,
        title: updatedData.title,
        content: updatedData.content,
      };
    } else {
      return post;
    }
  });
  localStorage.setItem(POST_KEY, JSON.stringify(newPosts));
  return newPosts;
}

export function deletePosts(postId) {
  const posts = loadPosts();
  const newPosts = posts.filter((post) => post.id !== postId);
  localStorage.setItem(POST_KEY, JSON.stringify(newPosts));
  return newPosts;
}
