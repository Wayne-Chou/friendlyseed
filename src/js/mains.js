
import good from '../img/good博士.webp'
import accessibility from '../img/無障礙.webp'
import homepicture from '../img/首頁圖.webp'
import indexBac from '../img/首頁背景.webp'
import gameill1 from '../img/game-ill1.webp'
import gameill2 from '../img/game-ill2.webp'
import gameill3 from '../img/game-ill3.webp'
import gameill4 from '../img/game-ill4.webp'
import gameill5 from '../img/game-ill5.webp'
import logregbac from '../img/登入註冊背景.webp'
import choImg1 from '../img/choImg1.webp'
import choImg2 from '../img/choImg2.webp'
import choImg3 from '../img/choImg3.webp'
import choImg4 from '../img/choImg4.webp'
import choosetext from '../img/choose-text.webp'
import Transitions from '../img/動畫圖1.webp'
import role1 from '../img/role1.webp'
import role2 from '../img/role2.webp'
import Liu1 from '../img/劉小帥.webp'
import Liu2 from '../img/劉小帥文字1.webp'
import Liu3 from '../img/劉小帥文字2.webp'
import Liu4 from '../img/劉小帥名子.webp'
import LiuAction from '../img/劉行動力圖.webp'
import LiuAction1 from '../img/劉行動力圖-1.webp'
import Liu5 from '../img/劉小帥平日圖1.webp'
import Liu6 from '../img/劉小帥平日圖2.webp'
import Liu7 from '../img/劉小帥平日圖3.webp'
import Liu8 from '../img/劉小帥平日圖4.webp'
import Liu9 from '../img/劉小帥假日圖.webp'
import Liu10 from '../img/劉小帥減碳圖.webp'
import LiuFloorPlan from '../img/劉小帥平面圖.webp'
import LiuFloorPlan1 from '../img/劉小帥平面圖1.webp'
import LiuFloorPlan2 from '../img/劉小帥平面圖2.webp'
import LiuFloorPlan3 from '../img/劉小帥平面圖3.webp'
import LiuFloorPlan4 from '../img/劉小帥平面圖4.webp'
import LiuFloorPlan5 from '../img/劉小帥平面圖5.webp'
import LiuFloorPlan6 from '../img/劉小帥平面圖6.webp'
import LiuFloorPlan7 from '../img/劉小帥平面圖7.webp'
import LiuFloorPlan8 from '../img/劉小帥平面圖8.webp'
import Liucard1 from '../img/劉卡片上下班搭捷運.webp'
import Liucard2 from '../img/劉卡片上下班騎電動車.webp'
import Liucard3 from '../img/劉卡片出門自帶水壺.webp'
import Liucard4 from '../img/劉卡片白天使用自然光.webp'
import Liucard5 from '../img/劉卡片冰箱不塞滿.webp'
import Liucard6 from '../img/劉卡片吃素食.webp'
import Liucard7 from '../img/劉卡片冷氣.webp'
import Liucard8 from '../img/劉卡片冷氣定時.webp'
import Liucard9 from '../img/劉卡片冷氣清理.webp'
import Liucard10 from '../img/劉卡片冷氣調高.webp'
import Liucard11 from '../img/劉卡片走路或騎較踏車.webp'
import Liucard12 from '../img/劉卡片走樓梯.webp'
import Liucard13 from '../img/劉卡片換更好冰箱.webp'
import Liucard14 from '../img/劉卡片換更好電視.webp'
import Liucard15 from '../img/劉卡片換更好電熱水器.webp'
import Liucard16 from '../img/劉卡片買二手衣.webp'
import Liucard17 from '../img/劉卡片電視電腦不同時開.webp'
import Liucard18 from '../img/劉卡片電腦休眠.webp'
import Liucard19 from '../img/劉卡片燈管全部換LED.webp'


// 漢堡選單開關
let hamburgerIcon = document.querySelector(".hamburger-icon");
let headerNav = document.querySelector(".header-nav");
let illustrateBtn = document.querySelector(".illustrate-btn")
let gameillustrate = document.querySelector(".game-illustrate");
let closeIcons = document.querySelectorAll(".fa-x");

hamburgerIcon.addEventListener("click", () => {
  headerNav.style.display = "block";
});

illustrateBtn.addEventListener("click", () => {
  gameillustrate.style.display = "block";
});



closeIcons.forEach(closeIcon => {
  closeIcon.addEventListener("click", () => {
   
    headerNav.style.display = "none";
    gameillustrate.style.display = "none";
  });
});




//彈窗開關
// 冷氣彈窗
let airConditionerPop = document.querySelector(".air-conditioner-Pop");
// 關閉按鈕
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
let PopCloseIcon = document.querySelectorAll(".Pop-close-icon");
let floorPlan1 = document.querySelector(".floor-plan1");
let floorPlan2 = document.querySelector(".floor-plan2");
let floorPlan3 = document.querySelector(".floor-plan3");
let floorPlan4 = document.querySelector(".floor-plan4");
let floorPlan5 = document.querySelector(".floor-plan5");
let floorPlanSmoke = document.querySelector(".floor-plan-smoke");
let floorPlanCar = document.querySelector(".floor-plan-car");
let greenLife = document.querySelector(".green-life");
let floorPlanPerson = document.querySelector(".floor-plan-person");
 floorPlan1.addEventListener("click", () => {
   
    airConditionerPop.style.display = "block";
   
  });
floorPlan2.addEventListener("click", () => {
   
    desktop.style.display = "block";
   
  });
floorPlan3.addEventListener("click", () => {
   
    refrigerator.style.display = "block";
   
  });

floorPlan4.addEventListener("click", () => {
   
    waterHeater.style.display = "block";
   
  });


floorPlan5.addEventListener("click", () => {
   
    television.style.display = "block";
   
  });

  floorPlanSmoke.addEventListener("click", () => {
   
   illumination.style.display = "block";
   
  });


  floorPlanCar.addEventListener("click", () => {
   
   transportation.style.display = "block";
   
  });

  floorPlanPerson.addEventListener("click", () => {
   
   greenLife.style.display = "block";
   
  });


// 彈窗關閉
PopCloseIcon.forEach(close=>{
  close.addEventListener("click", () => {
   
    airConditionerPop.style.display = "none";
    desktop.style.display="none";
   refrigerator.style.display="none";
   television.style.display="none";
   waterHeater.style.display="none";
   illumination.style.display="none";
   transportation.style.display="none";
   greenLife.style.display="none";
  });
})


// 卡牌計算
  document.addEventListener('DOMContentLoaded', () => {
            // 一開始為
            let total = 40;

            // 所有class
            const totalDisplays = document.querySelectorAll(".total");

            // 所有的卡片
            const cards = document.querySelectorAll('.card');

            // 訊息框
            //  const messageElement = document.getElementById('message');
            
            const messageElement = document.querySelectorAll('.message');
            // 已被選擇卡片位置
            const selectAction = document.getElementById('Select-action');

            // 更新卡片
            const updateCardState = () => {
                cards.forEach(card => {
                    const value = parseInt(card.getAttribute('data-value'), 10);
                    if (total < value && !card.classList.contains('active')) {
                        card.classList.add('disabled');
                    } else {
                        card.classList.remove('disabled');
                    }
                });
            };

            // 
            updateCardState();

            // 跑所有卡片
            cards.forEach(card => {
                // 卡片計算
                card.addEventListener('click', () => {
                    const value = parseInt(card.getAttribute('data-value'), 10);

                    
                    // 總數為0有active的卡片停止動作
                    if (total === 0 && !card.classList.contains('active')) {
                        return;
                    }

                    // 有active就移除並加卡片值加回去
                    if (card.classList.contains('active')) {
                        card.classList.remove('active');
                        total += value;

                        // 移除選取的卡片內容
                        const selectedCard = selectAction.querySelector(`img[src="${card.src}"]`);
                        if (selectedCard) {
                            selectAction.removeChild(selectedCard);
                        }

                        
                    } else {
                        // 如果總數為0，不添加新的卡片
                        if (total === 0) {
                            return;
                        }

                        // 如果剩餘的total無法扣除
                        if (total < value) {
                           
                            return;
                        }

                        // 添加active總數被減
                        card.classList.add('active');
                        total -= value;

                        // 創立圖片位置並添加card這個class並添加到Select-action
                        const selectedCard = document.createElement('img');
                        selectedCard.src = card.src;
                        selectedCard.className = 'card';
                        selectAction.appendChild(selectedCard);

                        
                        
                    }

                    // 如果總數小於或等於0，總數顯示為0
                    if (total <= 0) {
                        total = 0;
                        messageElement.classList.remove('hidden');
                    } else {
                        messageElement.classList.add('hidden');
                    }

                    // 更新總數資訊
                    totalDisplays.forEach(display => {
                        display.textContent = total; 
                    });

                    // 更新卡片狀態
                    updateCardState();
                });
            });
        });