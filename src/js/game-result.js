
document.addEventListener('DOMContentLoaded', () => {
    // 从 SessionStorage 中获取存储的卡牌数据
    const selectedCards = JSON.parse(sessionStorage.getItem('selectedCards'));

    // 选择要显示卡牌的容器
    const displayContainer = document.querySelector('.Select-action');

    // 创建 card-wrapper 容器
    const cardWrapper = document.createElement('div');
    cardWrapper.className = 'card-wrapper';
    
    // 确保选中的卡牌存在
    if (selectedCards && displayContainer) {
        selectedCards.forEach(cardData => {
            // 创建包含卡片图片和数据的 div
            const cardItem = document.createElement('div');
            cardItem.className = 'card-item';
            
            // 创建 img 元素
            const img = document.createElement('img');
            img.src = cardData.src;
            img.className = 'cards';
            img.setAttribute('data-value', cardData.value);
            img.setAttribute('data-score', cardData.score);
            img.setAttribute('data-color', cardData.color);
            
            // 创建显示 data-score 的 span 元素
            const scoreSpan = document.createElement('div');
            scoreSpan.textContent = `減碳分數 ${cardData.score} p`;
            scoreSpan.className = 'card-score';

            // 将 img 和 scoreSpan 添加到 cardItem 中
            cardItem.appendChild(img);
            cardItem.appendChild(scoreSpan);
            
            // 将 cardItem 添加到 cardWrapper 中
            cardWrapper.appendChild(cardItem);
        });
        
        // 将 cardWrapper 添加到 displayContainer 中
        displayContainer.appendChild(cardWrapper);
    }

    // 获取并显示计算结果
    const results = JSON.parse(sessionStorage.getItem('calculationResults'));

    if (results) {
        document.getElementById('carbonReduction').textContent = results.totalCarbonReduction;
        document.getElementById('electricitySavings').textContent = results.totalElectricitySavings;
        document.getElementById('costSavings').textContent = results.totalCostSavings;
        document.getElementById('yellowBrownScore').textContent = results.yellowBrownScore;
        document.getElementById('greenPurpleScore').textContent = results.greenPurpleScore;
        document.getElementById('combinedScore').textContent = results.combinedScore;
    }
});
