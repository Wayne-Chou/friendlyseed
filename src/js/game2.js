// 李媽媽卡牌綠色只能3選2,以及卡牌的值跟劉小帥不同需要特別注意

// 以選取的地方
let checkAction = document.querySelector(".check-action");
// 以選取的卡片
let cardAction = document.querySelector(".card-action");
// 關閉按鈕
let PopCloseIcon = document.querySelectorAll(".Pop-close-icon");

// 彈窗關閉
PopCloseIcon.forEach((close) => {
  close.addEventListener("click", () => {
    cardAction.style.display = "none";
  });
});
//   以選取卡牌彈窗
checkAction.addEventListener("click", () => {
  cardAction.style.display = "block";
});
