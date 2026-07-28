/*====================================
        AOS INITIALIZE
====================================*/

AOS.init({
    duration:1000,
    once:true,
    easing:"ease-in-out"
});

/*====================================
        TYPING EFFECT
====================================*/

new Typed("#typing",{

    strings:[
        "Frontend Developer",
        "React Developer",
        "Continuous Learner",
        "Responsive Web Designer",
        "Aspiring Full Stack Developer"
    ],

    typeSpeed:70,
    backSpeed:40,
    backDelay:1800,
    loop:true

});

/*====================================
        STICKY NAVBAR
====================================*/

const navbar=document.querySelector(".custom-navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY>60){

        navbar.style.background="rgba(10,15,31,.95)";
        navbar.style.boxShadow="0 8px 25px rgba(0,0,0,.3)";

    }else{

        navbar.style.background="rgba(10,15,31,.75)";
        navbar.style.boxShadow="none";

    }

});

/*====================================
      ACTIVE NAVIGATION
====================================*/

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".nav-link");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-150;

        const height=section.clientHeight;

        if(scrollY>=top){

            current=section.getAttribute("id");
        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});

/*====================================
        SMOOTH SCROLL
====================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({

            behavior:"smooth"

        });

    });

});

/*====================================
      BACK TO TOP BUTTON
====================================*/

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topBtn.style.display="flex";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/*====================================
      SCROLL PROGRESS BAR
====================================*/

const progress=document.createElement("div");

progress.id="progressBar";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

    const scrollTop=document.documentElement.scrollTop;

    const height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

    const percentage=(scrollTop/height)*100;

    progress.style.width=percentage+"%";

});

/*====================================
      CURSOR GLOW
====================================*/

const glow=document.createElement("div");

glow.className="cursor-glow";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

    glow.style.left=e.clientX+"px";
    glow.style.top=e.clientY+"px";

});

/*====================================
      FADE IN CARDS
====================================*/

const cards=document.querySelectorAll(

".skill-card,.project-card,.learning-card,.info-card"

);

const observer=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{

    threshold:.2

});

cards.forEach(card=>{

    observer.observe(card);

});

/*====================================
      PRELOADER
====================================*/

window.addEventListener("load",()=>{

    const loader=document.querySelector(".loader");

    if(loader){

        loader.classList.add("loader-hidden");

        setTimeout(()=>{

            loader.remove();

        },600);

    }

});

/*====================================
      YEAR AUTO UPDATE
====================================*/

const year=document.getElementById("year");

if(year){

    year.textContent=new Date().getFullYear();

}