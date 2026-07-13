//? color select
const pinkBtn = document.querySelector(".pink-btn");
const blueBtn = document.querySelector(".blue-btn");
const greenBtn = document.querySelector(".green-btn");
const yellowBtn = document.querySelector(".yellow-btn");

//? style select
const headCard = document.querySelector(".card__header--color");
const textCard = document.querySelector(".card__text");
const textFollower = document.querySelector(".follower");
const textFollowing = document.querySelector(".following");
const followBtn = document.querySelector(".btn-follow");
const msgBtn = document.querySelector(".btn-message");

//? Event for Change profile color
pinkBtn.addEventListener("click", (e) => {
  const newColor = "rgba(214, 12, 187, 0.949)";
  changeStyle(newColor);
});

blueBtn.addEventListener("click", (e) => {
  const newColor = "blue";
  changeStyle(newColor);
});

greenBtn.addEventListener("click", (e) => {
  const newColor = "green";
  changeStyle(newColor);
});

yellowBtn.addEventListener("click", (e) => {
  const newColor = "yellow";
  changeStyle(newColor);
});

function changeStyle(_color) {
  headCard.style.background = _color;
  textCard.style.color = _color;
  textFollower.style.color = _color;
  textFollowing.style.color = _color;
  followBtn.style.background = _color;
  msgBtn.style.color = _color;
  msgBtn.style.borderColor = _color;
}
