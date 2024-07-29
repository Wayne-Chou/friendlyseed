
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
import Liu5 from '../img/劉小帥平日圖1.webp'
import Liu6 from '../img/劉小帥平日圖2.webp'
import Liu7 from '../img/劉小帥平日圖3.webp'
import Liu8 from '../img/劉小帥平日圖4.webp'
import Liu9 from '../img/劉小帥假日圖.webp'
import Liu10 from '../img/劉小帥減碳圖.webp'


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

