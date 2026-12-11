import { comments, fetchComments, applyLocalLikes } from "./comments-data.js";
import { renderComments } from "./render.js";
import { initEventListeners } from "./event-listeners.js";

const commentsList = document.querySelector(".comments");
const nameInput = document.querySelector(".add-form-name");
const textInput = document.querySelector(".add-form-text");
const addButton = document.querySelector(".add-form-button");

const rerender = () => renderComments(commentsList, applyLocalLikes(comments));


commentsList.innerHTML =
  "<li class='comment'>Пожалуйста, подождите, комментарии загружаются…</li>";

fetchComments()
  .then(rerender)
  .catch((error) => {
    commentsList.innerHTML =
      error.message === "Failed to fetch"
        ? "Нет интернета, проверьте подключение и попробуйте ещё раз"
        : error.message;
  });

initEventListeners({
  commentsList,
  nameInput,
  textInput,
  addButton,
  rerender,
});

