let userName = document.querySelector("#userName")
let password = document.querySelector("#password")
let email = document.querySelector("#email")
let signUPBtn = document.querySelector("#signUP")
var alertDiv = document.querySelector(".alert")
var errorMsg = document.querySelector(".errorMsg");
var successMsg = document.querySelector(".successMsg");
var warningMsg = document.querySelector(".warningMsg");

var userList ; 

if(localStorage.getItem("user")==null){
    userList=[];
}else{
    userList=JSON.parse(localStorage.getItem("user"));
}

var form = document.querySelector("form");

form.addEventListener("submit", function(e){
    e.preventDefault(); // تمنع الريفريش
    addUser();
});


window.onload = function() {
    userName.focus();
  };

  function addUser(){
    if(userName.classList.contains("is-valid")&&email.classList.contains("is-valid")&&password.classList.contains("is-valid")){
        var user ={
        name : userName.value,
        email : email.value,
        password : password.value
        }
        userList.push(user);
        localStorage.setItem("user",JSON.stringify(userList));
        clear();

        successMsg.classList.remove("d-none");
        setTimeout(function(){
         window.location.href = 'login.html';
         },1000);
    }else{
        errorMsg.classList.remove("d-none");
    }
  }



  function userValidation(element){
    var regex={
        userName : /^[a-z]{3,12}.{0,1}[a-z]{0,10}$/ig ,
        email : /^[a-z]{3,10}[0-9]{0,5}@(gmail\.com|yahoo\.net)$/ig,
        password : /^[0-9]{8,20}[^a-zA-Z0-9]{1}$/
    }

    if(regex[element.id].test(element.value)){
        element.classList.add("is-valid")
        element.classList.remove("is-invalid")
        element.nextElementSibling.classList.add("d-none")
        warningMsg.classList.add("d-none");
    }else{
        element.classList.add("is-invalid")
        element.classList.remove("is-valid")
        element.nextElementSibling.classList.remove("d-none")
    }

    for(var i =0 ; i<userList.length ; i ++){
        if(userList[i].email==email.value){
             warningMsg.classList.remove("d-none");
             inputEmail.classList.add("is-invalid");
             inputEmail.classList.remove("is-valid");
        }
    }


    if(element.value==""){
        element.nextElementSibling.classList.add("d-none")
        element.classList.add("is-invalid")
    }


  }

userName.addEventListener("input",function(){
    userValidation(this); 
    errorMsg.classList.add("d-none");
    successMsg.classList.add("d-none")  
})
email.addEventListener("input",function(){
    userValidation(this);
    errorMsg.classList.add("d-none"); 
    successMsg.classList.add("d-none")     
})
password.addEventListener("input",function(){
    userValidation(this);
    errorMsg.classList.add("d-none"); 
    successMsg.classList.add("d-none") 
})

signUPBtn.addEventListener("click",function(){
    addUser();
})






function clear(){

    userName.value=null;
    email.value=null;
    password.value=null;

    userName.classList.remove("is-valid");
    email.classList.remove("is-valid");
    password.classList.remove("is-valid");

}