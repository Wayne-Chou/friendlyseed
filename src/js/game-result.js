document.addEventListener("DOMContentLoaded", () => {
  // 從 SessionStorage 中得到卡牌資料
  const selectedCards = JSON.parse(sessionStorage.getItem("selectedCards"));

  // 選擇要顯示卡牌的容器
  const displayContainer = document.querySelector(".Select-action");

  // 建立 card-wrapper 容器
  const cardWrapper = document.createElement("div");
  cardWrapper.className = "card-wrapper";

  // 确保選中的卡牌存在
  if (selectedCards && displayContainer) {
    selectedCards.forEach((cardData) => {
      // 建立包含卡片和圖片的 div
      const cardItem = document.createElement("div");
      cardItem.className = "card-item";

      // 建立 img
      const img = document.createElement("img");
      img.src = cardData.src;
      img.className = "cards";
      img.setAttribute("data-value", cardData.value);
      img.setAttribute("data-score", cardData.score);
      img.setAttribute("data-color", cardData.color);

      // 建立放減碳分數的地方
      const scoreSpan = document.createElement("div");
      scoreSpan.textContent = `減碳分數 ${cardData.score} `;
      scoreSpan.className = "card-score";

      // 将 img 和 scoreSpan 添加到 cardItem 中
      cardItem.appendChild(img);
      cardItem.appendChild(scoreSpan);

      // 将 cardItem 添加到 cardWrapper 中
      cardWrapper.appendChild(cardItem);
    });

    // 将 cardWrapper 添加到 displayContainer 中
    displayContainer.appendChild(cardWrapper);
  }

  // 顯示計算結果
  const results = JSON.parse(sessionStorage.getItem("calculationResults"));

  if (results) {
    document.getElementById("carbonReduction").textContent =
      results.totalCarbonReduction;
    document.getElementById("electricitySavings").textContent =
      results.totalElectricitySavings;
    document.getElementById("costSavings").textContent =
      results.totalCostSavings;
    document.getElementById("yellowBrownScore").textContent =
      results.yellowBrownScore;
    document.getElementById("greenPurpleScore").textContent =
      results.greenPurpleScore;
    document.getElementById("combinedScore").textContent =
      results.combinedScore;
  }
});
// 分隔線

// window.addEventListener("DOMContentLoaded", function () {
//   const urlParams = new URLSearchParams(window.location.search);
//   const group = urlParams.get("group"); // 取得 'group' 的參數值

//   if (group) {
//     // 根據 group 參數值選中對應的 radio button
//     const radio = document.querySelector(`input[data-group="${group}"]`);
//     if (radio) {
//       radio.checked = true;
//     }
//   }
// });

// // 監聽 radio buttons 的變化，並更新 URL
// document.querySelectorAll('input[name="panel-radio"]').forEach((radio) => {
//   radio.addEventListener("change", function () {
//     if (this.checked) {
//       const groupValue = this.getAttribute("data-group"); //取得data-group的值
//       const url = new URL(window.location); //取得當前網址
//       url.searchParams.set("group", groupValue); //更新data-group值
//       window.history.pushState({}, "", url); // 更新 URL 但不重載頁面
//     }
//   });
// });
