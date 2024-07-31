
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


//  document.addEventListener("DOMContentLoaded", function () {
//   const popContent = document.querySelector(".Pop-content");

//   if (!popContent) return;

//   let isDown = false;
//   let startX;
//   let scrollLeft;

//   popContent.addEventListener("mousedown", (e) => {
//     isDown = true;
//     popContent.classList.add("active");
//     startX = e.pageX - popContent.offsetLeft;
//     scrollLeft = popContent.scrollLeft;
//   });

//   popContent.addEventListener("mouseleave", () => {
//     isDown = false;
//     popContent.classList.remove("active");
//   });

//   popContent.addEventListener("mouseup", () => {
//     isDown = false;
//     popContent.classList.remove("active");
//   });

//   popContent.addEventListener("mousemove", (e) => {
//     if (!isDown) return;
//     e.preventDefault();
//     const x = e.pageX - popContent.offsetLeft;
//     const walk = (x - startX) * 100; 
//     popContent.scrollLeft = scrollLeft - walk;
//   });
// });




document.addEventListener('DOMContentLoaded', () => {
    let total = 40; 
    const totalDisplay = document.getElementById('total');
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const value = parseInt(card.getAttribute('data-value'), 10);
            total -= value; 
            totalDisplay.textContent = total; 
        });
    });
});
