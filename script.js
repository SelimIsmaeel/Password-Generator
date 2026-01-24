const btnEl = document.querySelector(".btn")
    const inputEl = document.getElementById("input")

const copyIconEl = document.querySelector(".fa-copy");

const alertContainerEl = document.querySelector(".alert-container")

btnEl.addEventListener("click",() =>{
    createPassowrd()
});

copyIconEl.addEventListener("click", () => {
    copyPassword();
    if (inputEl. value){
            alertContainerEl.classaList.remove("active");
        setTimeout(() =>{
            alertContainerEl.classaList.add("active");
        }, 1000);
    }
    // alertContainerEl.classaList.remove("active");
    
});


function  createPassowrd() {
    const chars = "0123456789";
    const passwordLength = 4;
    let password = "";
    for (let i = 0; i< passwordLength; i++) {
        const randomNum = Math.floor(Math.random() * chars.length); 
        password += chars.substring(randomNum, randomNum + 1);
    }
    inputEl.value = password;
    alertContainerEl.innerText = 
    password + "copied!";
}

function copyPassword() {
    inputEl.select();
    inputEl.setSelectionRange(0, 9999);
    navigator.clipboard.writeText(inputEl.value);
}

