// LARGE BOOK DATABASE (Array of Objects)

const books=[

{title:"Harry Potter",genre:"fantasy",mood:"excited",img:"https://images.unsplash.com/photo-1512820790803-83ca734da794"},

{title:"The Hobbit",genre:"fantasy",mood:"curious",img:"https://images.unsplash.com/photo-1495446815901-a7297e633e8d"},

{title:"Game of Thrones",genre:"fantasy",mood:"excited",img:"https://images.unsplash.com/photo-1473755504818-b72b6dfdc226"},

{title:"Sherlock Holmes",genre:"mystery",mood:"curious",img:"https://images.unsplash.com/photo-1544947950-fa07a98d237f"},

{title:"Gone Girl",genre:"thriller",mood:"sad",img:"https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"},

{title:"The Da Vinci Code",genre:"thriller",mood:"excited",img:"https://images.unsplash.com/photo-1519681393784-d120267933ba"},

{title:"Pride and Prejudice",genre:"romance",mood:"happy",img:"https://images.unsplash.com/photo-1474932430478-367dbb6832c1"},

{title:"Me Before You",genre:"romance",mood:"sad",img:"https://images.unsplash.com/photo-1521587760476-6c12a4b040da"},

{title:"Atomic Habits",genre:"selfhelp",mood:"motivated",img:"https://images.unsplash.com/photo-1516979187457-637abb4f9353"},

{title:"Think and Grow Rich",genre:"selfhelp",mood:"motivated",img:"https://images.unsplash.com/photo-1528207776546-365bb710ee93"},

{title:"Cosmos",genre:"science",mood:"curious",img:"https://images.unsplash.com/photo-1446776811953-b23d57bd21aa"},

{title:"Brief History of Time",genre:"science",mood:"curious",img:"https://images.unsplash.com/photo-1507842217343-583bb7270b66"},

{title:"Treasure Island",genre:"adventure",mood:"excited",img:"https://images.unsplash.com/photo-1512820790803-83ca734da794"}

];


// FORM EVENT

const form=document.getElementById("recommendForm");

form.addEventListener("submit",function(e){

e.preventDefault();

const genre=document.getElementById("genre").value;
const mood=document.getElementById("mood").value;


recommendBooks(genre,mood);

});


// RECOMMENDATION FUNCTION

function recommendBooks(genre,mood){

const results=document.getElementById("results");

results.innerHTML="";

books.forEach(book=>{

if(book.genre===genre && book.mood===mood){

results.innerHTML+=`

<div class="book-card">

<img src="${book.img}">

<h3>${book.title}</h3>

<p>${book.genre}</p>

</div>

`;

}

});

}


// DARK MODE

const toggle=document.getElementById("themeToggle");

toggle.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});


// LOCAL STORAGE (Save preference)

localStorage.setItem("site","Book Spectrum Project");