// 李媽媽卡牌綠色只能3選2,以及卡牌的值跟劉小帥不同需要特別注意

// 李媽媽房間冷氣
let mamaLifloor1 = document.querySelector(".mamaLi-floor1");
// 李媽媽電熱水器
let mamaLifloor2 = document.querySelector(".mamaLi-floor2");
// 李媽媽烘衣機
let mamaLifloor3 = document.querySelector(".mamaLi-floor3");
// 李媽媽10年冰箱
let mamaLifloor4 = document.querySelector(".mamaLi-floor4");
// 李媽媽客廳
let mamaLifloor5 = document.querySelector(".mamaLi-floor5");
// 李媽媽60吋電視
let mamaLifloor6 = document.querySelector(".mamaLi-floor6");
// 李媽媽桌上型電腦
let mamaLifloor7 = document.querySelector(".mamaLi-floor7");

// 李媽媽照明
let mamaillumination = document.querySelector(".mama-illumination");
// 李媽媽運輸
let mamatransportation = document.querySelector(".mama-transportation");
// 李媽媽綠生活
let mamagreelife = document.querySelector(".mama-gree-life");

// 以選取的地方
let checkAction = document.querySelector(".check-action");
// 以選取的卡片
let cardAction = document.querySelector(".card-action");
// 關閉按鈕
let PopCloseIcon = document.querySelectorAll(".Pop-close-icon");
// 冷氣彈窗
let airconditionerPop = document.querySelector(".air-conditioner-Pop");

// 電腦彈窗
let desktop = document.querySelector(".desktop");
// 熱水器彈窗
let electricWater = document.querySelector(".electric-water");

// 烘衣機彈窗
let clothesdryer = document.querySelector(".clothes-dryer");
// 冰箱彈窗
let refrigerator = document.querySelector(".refrigerator");
// 冰箱彈窗
let livingroom = document.querySelector(".living-room");
// 電視彈窗
let television = document.querySelector(".television");
// 照明彈窗
let illumination = document.querySelector(".illumination");

// 運具彈窗
let transportation = document.querySelector(".transportation");

let greenlife = document.querySelector(".green-life");

// 彈窗關閉
PopCloseIcon.forEach((close) => {
  close.addEventListener("click", () => {
    cardAction.style.display = "none";
    airconditionerPop.style.display = "none";
    desktop.style.display = "none";
    electricWater.style.display = "none";
    clothesdryer.style.display = "none";
    refrigerator.style.display = "none";
    livingroom.style.display = "none";
    television.style.display = "none";
    illumination.style.display = "none";
    transportation.style.display = "none";
    greenlife.style.display = "none";
  });
});
//   以選取卡牌彈窗
checkAction.addEventListener("click", () => {
  cardAction.style.display = "block";
});

// 房間冷氣彈窗
mamaLifloor1.addEventListener("click", () => {
  airconditionerPop.style.display = "block";
});

// 熱水器彈窗
mamaLifloor2.addEventListener("click", () => {
  electricWater.style.display = "block";
});

// 熱水器彈窗
mamaLifloor3.addEventListener("click", () => {
  clothesdryer.style.display = "block";
});

// 冰箱彈窗
mamaLifloor4.addEventListener("click", () => {
  refrigerator.style.display = "block";
});
// 客廳彈窗
mamaLifloor5.addEventListener("click", () => {
  livingroom.style.display = "block";
});

// 電視彈窗
mamaLifloor6.addEventListener("click", () => {
  television.style.display = "block";
});

// 電腦彈窗
mamaLifloor7.addEventListener("click", () => {
  desktop.style.display = "block";
});

// 照明彈窗
mamaillumination.addEventListener("click", () => {
  illumination.style.display = "block";
});

// 運具彈窗
mamatransportation.addEventListener("click", () => {
  transportation.style.display = "block";
});

// 綠生活彈窗
mamagreelife.addEventListener("click", () => {
  greenlife.style.display = "block";
});

// 李媽媽卡牌計算

document.addEventListener("DOMContentLoaded", () => {
  // 一開始為
  let total = 130;
  // 所有總數class
  const totalDisplays = document.querySelectorAll(".total");
  // 所有的卡片
  const cards = document.querySelectorAll(".cards");
  // 已被選取卡牌位置
  const selectActions = document.querySelectorAll(".Select-action");
  const submitBtn = document.getElementById("submitBtn");
  // 檢查是否有卡片被選取並計算
  const hasSelectedCards = () => {
    let hasCards = false;

    // 檢查選取區域是否有卡牌
    selectActions.forEach((selectAction) => {
      if (selectAction.querySelectorAll("img.cards").length > 0) {
        hasCards = true;
      }
    });

    return hasCards;
  };

  // 當選取區塊沒有卡片不能送出
  submitBtn.addEventListener("click", (event) => {
    if (!hasSelectedCards()) {
      event.preventDefault(); // 阻止跳轉
      alert("尚未選取行動，無法送出！");
    }
  });
  // 讀取SessionStorage中的已選取卡牌資料
  const loadSelectedCardsFromSessionStorage = () => {
    const storedCards =
      JSON.parse(sessionStorage.getItem("selectedCards")) || [];

    storedCards.forEach((storedCard) => {
      const card = Array.from(cards).find(
        (c) =>
          c.src === storedCard.src &&
          c.getAttribute("data-value") === storedCard.value
      );

      if (card) {
        card.classList.add("active");
        total -= parseInt(card.getAttribute("data-value"), 10);
        addCardToSelection(card);
      }
    });
    // 更新總數顯示
    totalDisplays.forEach((display) => {
      display.textContent = total;
    });
    // 更新卡牌狀態 (例如綠色卡片數量限制)
    updateCardState();
  };

  // 將選取的卡片新增到選取區域
  const addCardToSelection = (card) => {
    const selectedCard = document.createElement("img");
    selectedCard.src = card.src;
    selectedCard.className = "cards active"; // 保持紅色邊框的active class
    selectedCard.setAttribute("data-value", card.getAttribute("data-value"));
    selectedCard.setAttribute("data-score", card.getAttribute("data-score"));
    selectedCard.setAttribute("data-color", card.getAttribute("data-color"));

    selectActions.forEach((selectAction) => {
      const clonedCard = selectedCard.cloneNode(true);
      insertCardByColorOrder(selectAction, clonedCard);

      clonedCard.addEventListener("click", () => {
        const value = parseInt(clonedCard.getAttribute("data-value"), 10);
        total += value;

        clonedCard.remove();

        const originalCard = Array.from(cards).find(
          (c) =>
            c.src === clonedCard.src &&
            c.getAttribute("data-value") ===
              clonedCard.getAttribute("data-value")
        );
        if (originalCard) {
          originalCard.classList.remove("active");
        }

        totalDisplays.forEach((display) => {
          display.textContent = total;
        });

        updateCardState();
        updateSessionStorage();
        calculateReductions();
      });
    });
  };

  // 更新到SessionStorage
  const updateSessionStorage = () => {
    const selectedCards = [];
    selectActions.forEach((selectAction) => {
      const imgs = selectAction.querySelectorAll("img.cards");

      imgs.forEach((img) => {
        // 儲存卡片資料
        const cardData = {
          src: img.src,
          value: img.getAttribute("data-value"),
          score: img.getAttribute("data-score"),
          color: img.getAttribute("data-color"),
        };
        // 將卡片資料儲存到selectedCards
        selectedCards.push(cardData);
      });
    });
    // 將卡片資料儲存到sessionStorage
    sessionStorage.setItem("selectedCards", JSON.stringify(selectedCards));
  };

  // 更新所有卡牌狀態
  // 最多只能有2張綠色卡片被選
  const updateCardState = () => {
    let greenCardCount = 0;
    // 檢查有多少張綠色卡片被選取
    cards.forEach((card) => {
      const color = card.getAttribute("data-color");
      if (card.classList.contains("active") && color === "green") {
        greenCardCount++;
      }
    });
    // 更新每張卡片的狀態
    cards.forEach((card) => {
      const value = parseInt(card.getAttribute("data-value"), 10);
      const color = card.getAttribute("data-color");

      if (
        // 總分小於卡片值且卡片沒有被選取
        // 已選取2張綠色卡片後，將其他綠色卡片設為option-disabled
        (total < value && !card.classList.contains("active")) ||
        (greenCardCount >= 2 &&
          color === "green" &&
          !card.classList.contains("active"))
      ) {
        card.classList.add("option-disabled");
      } else {
        card.classList.remove("option-disabled");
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
    // 跑所有卡片並進行計算
    cards.forEach((card) => {
      // 如果卡片被選取
      if (card.classList.contains("active")) {
        const score = parseInt(card.getAttribute("data-score"), 10);
        const color = card.getAttribute("data-color");
        // 總減碳量 = 卡片分數 * 25
        totalCarbonReduction += score * 25;
        // 如果卡片不是綠色或紫色才計算省電量和省電費
        if (color !== "green" && color !== "purple") {
          // 總省電量 = 卡片分數 * 50
          totalElectricitySavings += score * 50;
          // 總省電費 = 卡片分數 * 50 * 3
          totalCostSavings += score * 50 * 3;
        }
        // 計算黃色和棕色的分數
        if (color === "yellow" || color === "brown") {
          yellowBrownScore += score;
        }
        // 計算綠色和紫色的分數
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
    // 黃色加上棕色
    document.getElementById("yellowBrownScore").textContent = yellowBrownScore;
    // 綠色加上紫色
    document.getElementById("greenPurpleScore").textContent = greenPurpleScore;
    // 所有顏色加總
    document.getElementById("combinedScore").textContent = combinedScore;
    // 儲存計算結果到sessionStorage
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

  // 根據顏色順序將卡片插入到選取位置
  const insertCardByColorOrder = (selectAction, card) => {
    const colorOrder = ["yellow", "brown", "purple", "green"];
    const cardColor = card.getAttribute("data-color");
    // 放入的位置
    const existingCards = Array.from(selectAction.children);
    let inserted = false;

    for (let i = 0; i < existingCards.length; i++) {
      const existingCardColor = existingCards[i].getAttribute("data-color");
      if (
        colorOrder.indexOf(cardColor) < colorOrder.indexOf(existingCardColor)
      ) {
        selectAction.insertBefore(card, existingCards[i]);
        inserted = true;
        break;
      }
    }
    // 如果沒有找到合適的位置，則將卡片插入到最後
    if (!inserted) {
      selectAction.appendChild(card);
    }
  };

  // 跑所有卡片並處理點擊事件
  cards.forEach((card) => {
    // 計算卡片
    card.addEventListener("click", () => {
      const value = parseInt(card.getAttribute("data-value"), 10);
      // 如果總數為0且其他沒有active的卡片，則停止操作
      if (total === 0 && !card.classList.contains("active")) {
        return;
      }
      // 如果卡片已被選取，則移除active並恢復總數
      if (card.classList.contains("active")) {
        card.classList.remove("active");
        total += value;
        // 從選取區域中移除對應的卡片
        selectActions.forEach((selectAction) => {
          const selectedCard = selectAction.querySelector(
            `img[src="${card.src}"]`
          );
          if (selectedCard) {
            selectAction.removeChild(selectedCard);
          }
        });
      } else {
        // 如果總數為0或小於卡片值，則停止操作
        if (total === 0 || total < value) {
          return;
        }
        // 添加active並減少總數
        card.classList.add("active");
        total -= value;
        // 建立img元素作為選取卡片
        const selectedCard = document.createElement("img");
        selectedCard.src = card.src;
        selectedCard.className = "cards active";
        selectedCard.setAttribute(
          "data-value",
          card.getAttribute("data-value")
        );
        selectedCard.setAttribute(
          "data-score",
          card.getAttribute("data-score")
        );
        selectedCard.setAttribute(
          "data-color",
          card.getAttribute("data-color")
        );
        // 根據顏色順序將卡片插入到選取位置
        selectActions.forEach((selectAction) => {
          insertCardByColorOrder(selectAction, selectedCard.cloneNode(true));
        });
      }
      // 更新總數資訊
      totalDisplays.forEach((display) => {
        display.textContent = total;
      });

      updateCardState();
      updateSessionStorage();
      calculateReductions();
    });
  });

  selectActions.forEach((selectAction) => {
    selectAction.addEventListener("click", (event) => {
      const clickedCard = event.target.closest("img.cards");
      if (clickedCard) {
        const value = parseInt(clickedCard.getAttribute("data-value"), 10);
        total += value;
        clickedCard.remove();

        const originalCard = Array.from(cards).find(
          (c) =>
            c.src === clickedCard.src &&
            c.getAttribute("data-value") ===
              clickedCard.getAttribute("data-value")
        );
        if (originalCard) {
          originalCard.classList.remove("active");
        }

        totalDisplays.forEach((display) => {
          display.textContent = total;
        });

        updateCardState();
        updateSessionStorage();
        calculateReductions();
      }
    });
  });

  loadSelectedCardsFromSessionStorage();
});
