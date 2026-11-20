const searchButton = document.querySelector("#search-button");
const searchBox = document.querySelector("#search-box");
searchButton.addEventListener("click",(event)=>{
    event.preventDefault();
    //remember to clear searchbox
    const url = `https://api.tvmaze.com/search/shows?q=${searchBox.value}`;
    
    
});

async function fetchData(link) {
    const response = await fetch(link);
    const data = await response.json();
    return data;    
}

function displayCards() {
    const displaySection = document.querySelector("#display-section");
    let i=0;
    while (i<20) {
    const demoCard = document.createElement("div");
    const demoImg = document.createElement("div");
    const demoName = document.createElement("div");
    const demoAirTime = document.createElement("div");

    demoCard.setAttribute("style", "display:flex; flex-direction:column; text-align:center; margin:20px;");
    demoImg.setAttribute("style", "height:295px; width:210px; background-color:#4258D5;");
    demoName.textContent="############";
    demoName.style.color="white";
    demoAirTime.textContent="(#### - ####)";
    demoAirTime.style.color="white";

    demoCard.appendChild(demoImg);
    demoCard.appendChild(demoName);
    demoCard.appendChild(demoAirTime);
    displaySection.appendChild(demoCard);

    i++;
    }
}

// displayCards();