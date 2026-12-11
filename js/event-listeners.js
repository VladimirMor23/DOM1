import { addComment } from "./api.js";
import { comments, fetchComments, toggleLike } from "./comments-data.js";

function likeHandler(event, rerender) {
  const btn = event.target.closest("button.like-button");
  if (!btn) return;

  const commentEl = event.target.closest(".comment");
  const comment = comments[Number(commentEl.dataset.index)];
  if (!comment) return; // защита от клика до загрузки данных

  toggleLike(comment.id); // лайки храним отдельно, не мутируя данные с сервера
  rerender();
}

function quoteHandler(event, textInput) {
  const commentEl = event.target.closest(".comment");
  if (!commentEl) return;

  const comment = comments[Number(commentEl.dataset.index)];
  if (!comment) return;

  const name = comment.author?.name ?? comment.name ?? "";

  textInput.value = `> ${name}: ${comment.text}\n`;
  textInput.focus();
  textInput.selectionStart = textInput.selectionEnd = textInput.value.length;
}

function addCommentHandler(nameInput, textInput, addButton, rerender) {
  nameInput.classList.remove("error");
  textInput.classList.remove("error");

  if (nameInput.value.trim() === "") {
    nameInput.classList.add("error");
    return;
  }
  if (textInput.value.trim() === "") {
    textInput.classList.add("error");
    return;
  }

  addButton.disabled = true;
  addButton.textContent = "Комментарий добавляется…";

  addComment({ name: nameInput.value, text: textInput.value })
    .then(() => fetchComments()) // свежие данные с сервера
    .then(() => rerender())
    .catch((error) => alert(error.message))
    .finally(() => {
      addButton.disabled = false;
      addButton.textContent = "Написать";
    });

  nameInput.value = "";
  textInput.value = "";
}

export function initEventListeners({
  commentsList,
  nameInput,
  textInput,
  addButton,
  rerender,
}) {
  commentsList.addEventListener("click", (event) => {
    if (event.target.closest("button.like-button")) {
      likeHandler(event, rerender);
      return;
    }
    quoteHandler(event, textInput);
  });

  addButton.addEventListener("click", () => {
    addCommentHandler(nameInput, textInput, addButton, rerender);
  });
}
