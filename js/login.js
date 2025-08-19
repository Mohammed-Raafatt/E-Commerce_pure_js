let userName = document.querySelector("#userName");
let password = document.querySelector("#password");
var loginBtn= document.querySelector(".login-btn");

var errorMsg=document.querySelector(".errorMsg");
var errorMsg2=document.querySelector(".errorMsg2");

let brand = document.querySelector(".brand");



window.onload = function() {
    userName.focus();
  };

function signIn(){

    console.log("heloo");
    

  
    var loginEmails=JSON.parse(localStorage.getItem("user"));

    if(localStorage.getItem("user")){
       for(var i=0;i<loginEmails.length;i++){
        if(loginEmails[i].name.includes(userName.value)&&userName.value!=""&&loginEmails[i].password.includes(password.value)&&password.value!=""){
            errorMsg.classList.add("d-none");
            window.location.href = 'index.html';
            localStorage.setItem("username",JSON.stringify(loginEmails[i].name));
            
            
        }  
    } 
    }
    if(userName.value=="" || password.value==""){
            errorMsg2.classList.remove("d-none");
            errorMsg.classList.add("d-none");
            
            
        }
        else{
            errorMsg.classList.remove("d-none")
        } 

    

}

loginBtn.addEventListener("click",function(){
    signIn();
})
