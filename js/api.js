const personalKey = "vova-moroz";
const BASE_URL = `https://wedev-api.sky.pro/api/v1/${personalKey}/comments`;

export function getComments() {
  return fetch(BASE_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Сервер недоступен, попробуйте позже");
      }
      return response.json();
    })
    .then((data) => data.comments);
}

export function addComment({ name, text }) {
  return fetch(BASE_URL, {
    method: "POST",
    body: JSON.stringify({ name, text }),
  }).then((response) => {
    if (response.status === 400) {
      return response.json().then((data) => {
        throw new Error(data.error);
      });
    }
    if (response.status === 500) {
      throw new Error("Сервер сломался, попробуйте позже");
    }
    if (!response.ok) {
      throw new Error("Неизвестная ошибка, попробуйте позже");
    }
    return response.json();
  });
}
