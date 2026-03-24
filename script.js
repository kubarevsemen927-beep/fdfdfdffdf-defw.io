const ADMIN_LOGIN="Semka1000";
const ADMIN_PASSWORD="1000";
let isAdmin=false;
let games=[];
let currentGameIndex=null;

const adminBtn=document.getElementById("adminBtn");
const loginWindow=document.getElementById("loginWindow");
const loginBtn=document.getElementById("loginBtn");
const adminPanel=document.getElementById("adminPanel");
const addGameBtn=document.getElementById("addGameBtn");
const approveBtn=document.getElementById("approveBtn");

adminBtn.onclick=()=>{ loginWindow.style.display="flex"; };

loginBtn.onclick=()=>{
    const login=document.getElementById("loginInput").value;
    const pass=document.getElementById("passInput").value;
    if(login===ADMIN_LOGIN && pass===ADMIN_PASSWORD){
        isAdmin=true;
        loginWindow.style.display="none";
        adminPanel.style.display="flex";
        alert("Добро пожаловать, администратор!");
    } else { alert("Неверный логин или пароль!"); }
};

addGameBtn.onclick=()=>{
    const name=document.getElementById("gameName").value;
    const imgFile=document.getElementById("gameImage").files[0];
    const zipFile=document.getElementById("gameZip").files[0];
    const desc=document.getElementById("gameDesc").value;
    if(!name || !imgFile || !zipFile){ alert("Заполните все поля!"); return; }
    const imgURL=URL.createObjectURL(imgFile);
    const zipURL=URL.createObjectURL(zipFile);
    const game={title:name,img:imgURL,zip:zipURL,desc};
    games.push(game);
    renderGames();
    alert("Игра добавлена!");
};

function renderGames(){
    const popular=document.getElementById("popularGames");
    const newGames=document.getElementById("newGames");
    const recommended=document.getElementById("recommendedGames");
    popular.innerHTML=""; newGames.innerHTML=""; recommended.innerHTML="";
    games.forEach((game,index)=>{
        const card=`<div class="game-card">
            <img src="${game.img}" />
            <h4>${game.title}</h4>
            <p>${game.desc}</p>
            <button onclick="openChat(${index})">Скачать</button>
        </div>`;
        popular.innerHTML+=card;
        newGames.innerHTML+=card;
        recommended.innerHTML+=card;
    });
}

function openChat(gameIndex){
    currentGameIndex=gameIndex;
    document.getElementById("chatWindow").style.display="flex";
    document.getElementById("downloadBtn").style.display="none";
}

// Сохранение данных игры
localStorage.setItem('score', score);
localStorage.setItem('level', level);
localStorage.setItem('playerName', playerName);

// Загрузка данных после перезагрузки
let savedScore = localStorage.getItem('score');
let savedLevel = localStorage.getItem('level');
let savedPlayerName = localStorage.getItem('playerName');

// Проверка на наличие данных
if (savedScore !== null) {
    score = savedScore;
    level = savedLevel;
    playerName = savedPlayerName;
}