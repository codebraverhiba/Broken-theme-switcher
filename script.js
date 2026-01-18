const button=document.getElementById("toggle");//The id is missing an e at the end
const body=document.querySelector("body");//Theres a missing y at the end
button.addEventListener("click",toggleTheme);
function toggleTheme(){//There are no parantheses after the functions name
    body.classList.toggle("dark");
}