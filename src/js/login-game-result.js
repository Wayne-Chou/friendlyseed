document.addEventListener("DOMContentLoaded", () => {
  // 根據參數顯示內容
  const urlParams = new URLSearchParams(window.location.search);
  const group = urlParams.get("group") || "1"; // 預設 group 為 1

  // 根據 URL 參數顯示對應的值
  const radio = document.querySelector(`input[data-group="${group}"]`);
  if (radio) {
    radio.checked = true;
  }

  // 從 SessionStorage 拿資料
  const selectedCards = JSON.parse(sessionStorage.getItem("selectedCards"));
  const results = JSON.parse(sessionStorage.getItem("calculationResults"));

  // 找到對應的 content 區域
  const selectedContentGroup = document.querySelector(
    `.content-group.content${group}`
  );

  if (selectedCards && selectedContentGroup) {
    const displayContainer =
      selectedContentGroup.querySelector(".Select-action");
    displayContainer.innerHTML = ""; // 清空之前的卡片顯示
    const cardWrapper = document.createElement("div");
    cardWrapper.className = "card-wrapper";

    selectedCards.forEach((cardData) => {
      const cardItem = document.createElement("div");
      cardItem.className = "card-item";

      const img = document.createElement("img");
      img.src = cardData.src;
      img.className = "cards";
      img.setAttribute("data-value", cardData.value);
      img.setAttribute("data-score", cardData.score);
      img.setAttribute("data-color", cardData.color);

      const scoreSpan = document.createElement("div");
      scoreSpan.textContent = `減碳分數 ${cardData.score}`;
      scoreSpan.className = "card-score";

      cardItem.appendChild(img);
      cardItem.appendChild(scoreSpan);
      cardWrapper.appendChild(cardItem);
    });

    displayContainer.appendChild(cardWrapper);
  }

  // 顯示計算結果
  if (results && selectedContentGroup) {
    selectedContentGroup.querySelector("#carbonReduction").textContent =
      results.totalCarbonReduction;
    selectedContentGroup.querySelector("#electricitySavings").textContent =
      results.totalElectricitySavings;
    selectedContentGroup.querySelector("#costSavings").textContent =
      results.totalCostSavings;
    selectedContentGroup.querySelector("#yellowBrownScore").textContent =
      results.yellowBrownScore;
    selectedContentGroup.querySelector("#greenPurpleScore").textContent =
      results.greenPurpleScore;
    selectedContentGroup.querySelector("#combinedScore").textContent =
      results.combinedScore;
  }
});

// 監聽 radio 變化來顯示對應的內容
document.querySelectorAll('input[name="panel-radio"]').forEach((radio) => {
  radio.addEventListener("change", function () {
    if (this.checked) {
      const groupValue = this.getAttribute("data-group");
      const url = new URL(window.location);
      url.searchParams.set("group", groupValue);
      window.history.pushState({}, "", url); // 更新 URL 無刷新

      // 從 SessionStorage 中拿資料
      const selectedCards = JSON.parse(sessionStorage.getItem("selectedCards"));
      const results = JSON.parse(sessionStorage.getItem("calculationResults"));

      // 找到對應的 content 區域
      const selectedContentGroup = document.querySelector(
        `.content-group.content${groupValue}`
      );

      if (selectedCards && selectedContentGroup) {
        const displayContainer =
          selectedContentGroup.querySelector(".Select-action");
        displayContainer.innerHTML = ""; // 清空之前的卡片顯示
        const cardWrapper = document.createElement("div");
        cardWrapper.className = "card-wrapper";

        selectedCards.forEach((cardData) => {
          const cardItem = document.createElement("div");
          cardItem.className = "card-item";

          const img = document.createElement("img");
          img.src = cardData.src;
          img.className = "cards";
          img.setAttribute("data-value", cardData.value);
          img.setAttribute("data-score", cardData.score);
          img.setAttribute("data-color", cardData.color);

          const scoreSpan = document.createElement("div");
          scoreSpan.textContent = `減碳分數 ${cardData.score}`;
          scoreSpan.className = "card-score";

          cardItem.appendChild(img);
          cardItem.appendChild(scoreSpan);
          cardWrapper.appendChild(cardItem);
        });

        displayContainer.appendChild(cardWrapper);
      }

      // 顯示計算結果
      if (results && selectedContentGroup) {
        selectedContentGroup.querySelector("#carbonReduction").textContent =
          results.totalCarbonReduction;
        selectedContentGroup.querySelector("#electricitySavings").textContent =
          results.totalElectricitySavings;
        selectedContentGroup.querySelector("#costSavings").textContent =
          results.totalCostSavings;
        selectedContentGroup.querySelector("#yellowBrownScore").textContent =
          results.yellowBrownScore;
        selectedContentGroup.querySelector("#greenPurpleScore").textContent =
          results.greenPurpleScore;
        selectedContentGroup.querySelector("#combinedScore").textContent =
          results.combinedScore;
      }
    }
  });
});
