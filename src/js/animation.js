// 動畫
document.addEventListener("DOMContentLoaded", () => {
  // 汽車
  const cutscene1 = document.querySelector(".cutscene1");
  // 動畫區塊
  const transitionsImg = document.querySelector(".transitions-img");

  // 監聽汽車圖片
  cutscene1.addEventListener("animationend", (event) => {
    // 當汽車圖片跑完動畫時添加class

    if (event.animationName === "SlideOutRight") {
      transitionsImg.classList.add("hide");
    }
  });
});
