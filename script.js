const items=document.querySelectorAll(".fade");

window.addEventListener("scroll",()=>{

items.forEach(item=>{

let top=item.getBoundingClientRect().top;

if(top<window.innerHeight-100){

item.classList.add("show");

}

});

});

window.dispatchEvent(new Event("scroll"));
// In script.js
// Remove the old scroll event listener script entirely.
// Use only this IntersectionObserver:

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // This triggers as soon as the element is seen, 
        // including when the page first loads!
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1 // Triggers when 10% of the element is visible
});

// Select all elements you want to fade
document.querySelectorAll('.fade').forEach(el => observer.observe(el));
