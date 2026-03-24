let chatMessages=[];
let downloadAllowed=false;

const chatInput=document.getElementById("chatInput");
const sendBtn=document.getElementById("sendBtn");
const downloadBtn=document.getElementById("downloadBtn");
const adminChatInput=document.getElementById("adminChatInput");
const sendAdminBtn=document.getElementById("sendAdminBtn");
const adminChat=document.getElementById("adminChat");
const approveBtn=document.getElementById("approveBtn");

sendBtn.onclick=()=>{
    const text=chatInput.value;
    if(!text) return;
    chatMessages.push({from:"user",text});
    chatInput.value="";
    updateChats();
};

sendAdminBtn.onclick=()=>{
    const text=adminChatInput.value;
    if(!text) return;
    chatMessages.push({from:"admin",text});
    adminChatInput.value="";
    updateChats();
};

approveBtn.onclick=()=>{
    downloadAllowed=true;
    downloadBtn.style.display="inline-block";
    alert("Скачивание разрешено пользователю!");
};

downloadBtn.onclick=()=>{
    if(currentGameIndex!==null && downloadAllowed){
        window.open(games[currentGameIndex].zip);
    } else { alert("Скачивание ещё не одобрено!"); }
};

function updateChats(){
    const userDiv=document.getElementById("chatMessages");
    userDiv.innerHTML="";
    adminChat.innerHTML="";
    chatMessages.forEach(msg=>{
        const line=`<div style="color:${msg.from==="user"?"#00ffcc":"#ffcc00"};">
            ${msg.from==="user"?"Пользователь":"Админ"}: ${msg.text}</div>`;
        userDiv.innerHTML+=line;
        adminChat.innerHTML+=line;
    });
    userDiv.scrollTop=userDiv.scrollHeight;
    adminChat.scrollTop=adminChat.scrollHeight;
}