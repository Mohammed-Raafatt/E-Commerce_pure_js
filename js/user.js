
let userInfo = document.querySelector("#userInfo")
let user = document.querySelector("#user")
let links = document.querySelector("#links")


console.log(localStorage.getItem("user"));




if (localStorage.getItem("user")) {
    links.remove();
    user.style.display = 'block'
    userInfo.style.display = "flex";
    let currUser = JSON.parse(localStorage.getItem("username"));
    user.innerHTML = "Welcome " + currUser;
}

let logOutBtn = document.querySelector("#logOut");
logOutBtn.addEventListener("click",logOut)
function logOut() {
    setTimeout(() => {
        window.location = "login.html"
    }, 500);

}