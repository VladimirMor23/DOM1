import { getComments } from "./api.js";

export let comments = [];

const likedIds = new Set();

export function toggleLike(id) {
  if (likedIds.has(id)) {
    likedIds.delete(id);
  } else {
    likedIds.add(id);
  }
}

export function applyLocalLikes(list) {
  return list.map((comment) => ({
    ...comment,
    isLiked: likedIds.has(comment.id),
    likes: comment.likes + (likedIds.has(comment.id) ? 1 : 0),
  }));
}

export function fetchComments() {
  return getComments().then((data) => {
    comments = data;
  });
}
