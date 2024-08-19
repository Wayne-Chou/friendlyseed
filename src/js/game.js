//彈窗開關
// 冷氣彈窗
let airConditionerPop = document.querySelector(".air-conditioner-Pop");
// 電腦彈窗
let desktop = document.querySelector(".desktop");
// 冰箱彈窗
let refrigerator = document.querySelector(".refrigerator");
// 電視彈窗
let television = document.querySelector(".television");
// 電熱水器
let waterHeater = document.querySelector(".water-heater");
// 照明
let illumination = document.querySelector(".illumination");
// 運輸工具
let transportation = document.querySelector(".transportation");
// 關閉按鈕
let PopCloseIcon = document.querySelectorAll(".Pop-close-icon");
// 房間冷氣圖
let floorPlan1 = document.querySelector(".floor-plan1");
// 桌上型電腦圖
let floorPlan2 = document.querySelector(".floor-plan2");
// 小冰箱圖
let floorPlan3 = document.querySelector(".floor-plan3");
// 電熱水器圖
let floorPlan4 = document.querySelector(".floor-plan4");
// 42吋電視圖
let floorPlan5 = document.querySelector(".floor-plan5");
// 抽菸圖
let floorPlanSmoke = document.querySelector(".floor-plan-smoke");
// 汽車圖
let floorPlanCar = document.querySelector(".floor-plan-car");
// 綠生活彈窗
let greenLife = document.querySelector(".green-life");
// 綠生活劉小帥圖
let floorPlanPerson = document.querySelector(".floor-plan-person");
// 以選取的地方
let checkAction = document.querySelector(".check-action");
// 以選取的卡片
let cardAction = document.querySelector(".card-action");
// 房間冷氣彈窗
floorPlan1.addEventListener("click", () => {
  airConditionerPop.style.display = "block";
});
// 桌上型彈窗
floorPlan2.addEventListener("click", () => {
  desktop.style.display = "block";
});
//   小冰箱彈窗
floorPlan3.addEventListener("click", () => {
  refrigerator.style.display = "block";
});
// 電熱水氣彈窗
floorPlan4.addEventListener("click", () => {
  waterHeater.style.display = "block";
});

// 42吋電視彈窗
floorPlan5.addEventListener("click", () => {
  television.style.display = "block";
});

//   抽菸彈窗
floorPlanSmoke.addEventListener("click", () => {
  illumination.style.display = "block";
});

// 交通汽車彈窗
floorPlanCar.addEventListener("click", () => {
  transportation.style.display = "block";
});

//   綠生活人彈窗
floorPlanPerson.addEventListener("click", () => {
  greenLife.style.display = "block";
});
//   以選取卡牌彈窗
checkAction.addEventListener("click", () => {
  cardAction.style.display = "block";
});

// 彈窗關閉
PopCloseIcon.forEach((close) => {
  close.addEventListener("click", () => {
    airConditionerPop.style.display = "none";
    desktop.style.display = "none";
    refrigerator.style.display = "none";
    television.style.display = "none";
    waterHeater.style.display = "none";
    illumination.style.display = "none";
    transportation.style.display = "none";
    greenLife.style.display = "none";
    cardAction.style.display = "none";
  });
});

// 卡牌計算

document.addEventListener("DOMContentLoaded", () => {
  // 一開始為
  let total = 40;
  // 所有總數class
  const totalDisplays = document.querySelectorAll(".total");
  //  所有的卡片
  const cards = document.querySelectorAll(".cards");
  // 已被選取卡牌位置
  const selectActions = document.querySelector(".Select-action");
  // 更新到SessionStorage
  const updateSessionStorage = () => {
    const selectedCards = [];
    const imgs = selectActions.querySelectorAll("img.cards");

    imgs.forEach((img) => {
      // 儲存卡片資料
      const cardData = {
        src: img.src,
        value: img.getAttribute("data-value"),
        score: img.getAttribute("data-score"),
        color: img.getAttribute("data-color"),
      };
      //將卡片資料儲存到selectedCards
      selectedCards.push(cardData);
    });
    // 將卡片資料儲存到sessionStorage
    sessionStorage.setItem("selectedCards", JSON.stringify(selectedCards));
  };
  // 更新所有卡牌
  const updateCardState = () => {
    // 檢查是否有綠色卡片
    let greenCardSelected = false;
    // 跑所有卡片
    cards.forEach((card) => {
      // 檢查卡片顏色
      const color = card.getAttribute("data-color");
      // 如果卡片被選取並且顏色是綠色
      if (card.classList.contains("active") && color === "green") {
        // 表示綠色卡片被選取
        greenCardSelected = true;
      }
    });
    // 計算卡片值
    cards.forEach((card) => {
      // 取得卡片值
      const value = parseInt(card.getAttribute("data-value"), 10);
      // 取得卡片顏色
      const color = card.getAttribute("data-color");
      // 判斷是否添加disabled
      if (
        // 總分小於卡片值且卡片沒有被選取
        // 如果已經選取了1張綠色卡片，並且另外1張綠色卡片還沒辦選到
        (total < value && !card.classList.contains("active")) ||
        (greenCardSelected &&
          color === "green" &&
          !card.classList.contains("active"))
        // 哪個條件成立就加上disabled
      ) {
        card.classList.add("disabled");
        // 沒有則移除
      } else {
        card.classList.remove("disabled");
      }
    });
  };
  // 計算減碳分數
  const calculateReductions = () => {
    // 總減碳量
    let totalCarbonReduction = 0;
    // 總省電量
    let totalElectricitySavings = 0;
    // 總省電費
    let totalCostSavings = 0;
    // 計算黃色跟棕色分數
    let yellowBrownScore = 0;
    // 計算紫色跟綠色分數
    let greenPurpleScore = 0;
    // 跑所有卡片
    cards.forEach((card) => {
      if (card.classList.contains("active")) {
        const score = parseInt(card.getAttribute("data-score"), 10);
        const color = card.getAttribute("data-color");
        // 總減碳量=卡片分數*25
        totalCarbonReduction += score * 25;
        // 卡片如果不是綠色或是紫色就會計算總省電量跟總省電費
        if (color !== "green" && color !== "purple") {
          // 總省電量=卡片分數*50
          totalElectricitySavings += score * 50;
          // 總省電費=卡片分數*50*3
          totalCostSavings += score * 50 * 3;
        }

        // 計算黃色跟棕色的分數
        if (color === "yellow" || color === "brown") {
          yellowBrownScore += score;
        }
        // 計算綠色跟紫色的分數
        if (color === "green" || color === "purple") {
          greenPurpleScore += score;
        }
      }
    });

    // 所有顏色加起來的總分
    const combinedScore = yellowBrownScore + greenPurpleScore;
    // 將各個值顯示到前台
    // 減碳量
    document.getElementById("carbonReduction").textContent =
      totalCarbonReduction;
    // 省電量
    document.getElementById("electricitySavings").textContent =
      totalElectricitySavings;
    // 省電費
    document.getElementById("costSavings").textContent = totalCostSavings;
    // 黃色跟棕色分數
    document.getElementById("yellowBrownScore").textContent = yellowBrownScore;
    // 紫色跟綠色分數
    document.getElementById("greenPurpleScore").textContent = greenPurpleScore;
    // 所有顏色分數
    document.getElementById("combinedScore").textContent = combinedScore;

    // 將所有值存起來
    const results = {
      totalCarbonReduction,
      totalElectricitySavings,
      totalCostSavings,
      yellowBrownScore,
      greenPurpleScore,
      combinedScore,
    };
    sessionStorage.setItem("calculationResults", JSON.stringify(results));
  };

  // 跑所有卡片
  cards.forEach((card) => {
    // 計算卡片
    card.addEventListener("click", () => {
      const value = parseInt(card.getAttribute("data-value"), 10);
      const color = card.getAttribute("data-color");
      // 如果總數為0且其他沒有active的卡片停止做任何事
      if (total === 0 && !card.classList.contains("active")) {
        return;
      }
      // 如果卡片有active,要移除總數要加回卡片上面的值
      if (card.classList.contains("active")) {
        card.classList.remove("active");
        total += value;
        // 選取要移除的卡片
        const selectedCard = selectActions.querySelector(
          `img[src="${card.src}"]`
        );
        if (selectedCard) {
          selectActions.removeChild(selectedCard);
        }
        // 總數=0或是總數小於卡片不停止動作
      } else {
        if (total === 0 || total < value) {
          return;
        }
        // 添加active並且總數扣除卡片值
        card.classList.add("active");
        total -= value;
        // 建立img
        const selectedCard = document.createElement("img");
        // 建立卡片
        selectedCard.src = card.src;
        // 添加card這個class
        selectedCard.className = "cards";
        // 設定data-value
        selectedCard.setAttribute(
          "data-value",
          card.getAttribute("data-value")
        );
        // 設定data-score
        selectedCard.setAttribute(
          "data-score",
          card.getAttribute("data-score")
        );
        // 設定data-color
        selectedCard.setAttribute(
          "data-color",
          card.getAttribute("data-color")
        );

        let inserted = false;
        const existingCards = selectActions.querySelectorAll("img.cards");

        // 在相同颜色的卡片后面插入新卡片
        existingCards.forEach((existingCard) => {
          const existingColor = existingCard.getAttribute("data-color");
          if (existingColor === color) {
            selectActions.insertBefore(selectedCard, existingCard.nextSibling);
            inserted = true;
          }
        });

        // 如果没有找到相同颜色的卡片，则插入到最后
        if (!inserted) {
          selectActions.appendChild(selectedCard);
        }
      }
      // 最後更新總數資訊
      totalDisplays.forEach((display) => {
        display.textContent = total;
      });

      updateCardState();
      updateSessionStorage();
      calculateReductions();
    });
  });
});
