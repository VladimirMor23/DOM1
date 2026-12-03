import { comments } from "./comments-data.js";
import { renderComments } from "./render.js";
import { initEventListeners } from "./event-listeners.js";

const commentsList = document.querySelector(".comments");
const nameInput = document.querySelector(".add-form-name");
const textInput = document.querySelector(".add-form-text");
const addButton = document.querySelector(".add-form-button");

const rerender = () => renderComments(commentsList, comments);

renderComments(commentsList, comments);
initEventListeners({
  commentsList,
  nameInput,
  textInput,
  addButton,
  comments,
  rerender,
});
