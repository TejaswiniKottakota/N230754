alert("welcome to my portfolio!")
let greeting=document.getElementById("greeting");
let hour=new Date().getHours();
if(hour<12){
    greeting.textContent="Good Morning!";
}
else if(hour<17){
    greeting.textContent="Good Afternoon!";
}
else{
    greeting.textContent="Good Evening!";
}
let year=document.getElementById("year");
year.textContent=new
Date().getFullYear();
let themebtn=document.getElementById("themebtn");
themebtn.addEventListener("click",function()
{
    document.body.classList.toggle("dark-mode");
});
let skills=["HTML","CSS","JavaScript","Java","Python","C Programming"];
let skillscontainer=document.getElementById("skills-list");
for(let skill of skills){
    let div=document.createElement("div");
    div.textContent=skill;
    skillscontainer.appendChild(div);
}
let projects=[{title:"portfolio Website",description:"A Personal website created using HTML and CSS.",link:"https://github.com/"},{title:"Calculator",description:"A simple calculator.",link:"https://github.com/"}];
let projectcontainer=document.getElementById("project-list");
if(projectcontainer){
    projectconatiner.innerHTML="";
}
for(let project of projects){
    let card=document.createElement("div");
    card.className="project-card";
    card.innerHTML=`
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <a href="${project.link}" target="blank" rel="noopener" class="project-link"> view project</a>`;
    projectcontainer.appendChild(card);
}
let contactform=document.getElementById("contactform");
contactform.addEventListener("submit",function(event){
    event.preventDefault();
    let name=document.getElementById("name").value.trim();
    let email=document.getElementById("email").value.trim();
    let message=document.getElementById("message").value.trim();
    if(name.length<3){
        error.textContent="Name must be atleast 3 characters long.";
        return;
    }
    let emailpattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailpattern.test(email)){
        error.textContent="Please enter a valid email address.";
        return;
    }
    if(message.lenght<10){
        error.textContent="Message must be atleast 10 characters long.";
        return;
    }
    error.style.color="green";
    error.textContent="Form submitted successfully!";
    contactform.reset();
});
let topbtn=document.getElementById('topbtn');
window.addEventListener('scroll',function(){
    if(window.scrollY>300){
        topbtn.style.display='inline-block';
    }
    else{
        topbtn.style.display='none';
    }
});
topbtn.addEventListener('click',function(){
    window.scrollTo({top:0,behavior:"smooth"});
});
document.querySelectorAll(".project-link").forEach(function(link){
    link.addEventListener("click",function(event){
        let answer=confirm("Do you want to open this project?");
        if(!answer){
            event.preventDefault();
        }
    });
});