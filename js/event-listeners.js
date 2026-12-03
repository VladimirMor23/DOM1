import { escapeHtml } from "./sanitize.js";

function likeHandler(event, comments, rerender) {
  const btn = event.target.closest("button.like-button");
  if (!btn) return;

  const commentEl = event.target.closest(".comment");
  const comment = comments[Number(commentEl.dataset.index)];

  comment.isLiked = !comment.isLiked;
  comment.likes += comment.isLiked ? 1 : -1;
  rerender();
}

function quoteHandler(event, comments, textInput) {
  const commentEl = event.target.closest(".comment");
  if (!commentEl) return;

  const comment = comments[Number(commentEl.dataset.index)];
  textInput.value = `> ${comment.name}: ${comment.text}\n`;
  textInput.focus();
  textInput.selectionStart = textInput.selectionEnd = textInput.value.length;
}

function addCommentHandler(nameInput, textInput, comments, rerender) {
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

  const now = new Date();
  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const year = String(now.getFullYear()).slice(-2);
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");

  comments.push({
    name: nameInput.value,
    date: `${day}.${month}.${year} ${hours}:${minutes}`,
    text: textInput.value,
    likes: 0,
    isLiked: false,
  });

  rerender();
  nameInput.value = "";
  textInput.value = "";
}

export function initEventListeners({
  commentsList,
  nameInput,
  textInput,
  addButton,
  comments,
  rerender,
}) {
  commentsList.addEventListener("click", (event) => {
    if (event.target.closest("button.like-button")) {
      likeHandler(event, comments, rerender);
      return;
    }
    quoteHandler(event, comments, textInput);
  });

  addButton.addEventListener("click", () => {
    addCommentHandler(nameInput, textInput, comments, rerender);
  });
}
