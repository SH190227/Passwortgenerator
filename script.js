let password = "";

function generatePassword() {
    characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890$&@€#+-*"

for (let i = 0; i <= 13 ; i++){
    randomIndex = Math.floor(Math.random() * characters.length);
password = password + characters.charAt(randomIndex);

}
    
    document.getElementById("bar").innerHTML = password;
document.getElementById("generateBtn").disabled = true;
    
}


function resetBtn(){
    document.getElementById("bar").textContent = "";
    password = "";
    document.getElementById("generateBtn").disabled = false;
}

function copyBtn(){
    navigator.clipboard.writeText(password);
    document.querySelector(".messageContainer").style.display = "flex";
}

function cancelBtn(){
    document.querySelector(".messageContainer").style.display = "none";
}

let visible = true;
let privacy = "**************";
function eyesToggle(){
    if(visible){
        document.getElementById("bar").innerHTML = privacy;
        visible = false;
    }
    else {
        document.getElementById("bar").innerHTML = password;
        visible = true;
    }
    
}