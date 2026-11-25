const searchButton = document.querySelector("#search-button");
const searchBox = document.querySelector("#search-box");
const toggleShows = document.querySelector(".toggle-shows");
const togglePeople = document.querySelector(".toggle-people");
const detailsDialog = document.querySelector("#details-dialog");
let activeCardData = [];

// #region dummyButton-dialogTrigger
const dialogTrigger = document.querySelector("#dummy");
dialogTrigger.addEventListener("click",()=>detailsDialog.showModal());
// #endregion

// #region searchChoices-shows/people-toggle
toggleShows.addEventListener("click",(event)=>{
    event.preventDefault();
    toggleShows.classList.add("selected");
    togglePeople.classList.remove("selected");
});

togglePeople.addEventListener("click",(event)=>{
    event.preventDefault();
    togglePeople.classList.add("selected");
    toggleShows.classList.remove("selected");
});
// #endregion

searchButton.addEventListener("click",async (event)=>{
    event.preventDefault();
    let url = `https://api.tvmaze.com/search/shows?q=${searchBox.value}`;
    if(togglePeople.classList.contains("selected")) {
        url = `https://api.tvmaze.com/search/people?q=${searchBox.value}`;
        console.log(url);
        displayPeople(await fetchData(url));
    } else {
        displayCards(await fetchData(url));
    }
    searchBox.value="";
});

async function fetchData(link) {
    const response = await fetch(link);
    const data = await response.json();
    return data;    
}

function displayCards(payload) {
    const displaySection = document.querySelector("#display-section");
    displaySection.replaceChildren();
    activeCardData = payload;
    let i=0;
    while (i<payload.length) {
    const demoCard = document.createElement("div");
    demoCard.dataset.index=i;
    // demoCard.classList.add=`${
    //     payload[i].show.genres.length!==0
    //     ?payload[i].show.genres
    //     :"uncategorized"
    // }`; use when implementing genre filtering
    const demoImg = document.createElement("img");
    const demoName = document.createElement("div");
    const demoAirTime = document.createElement("div");

    demoCard.style.cssText = `
        display:flex; 
        flex-direction:column; 
        text-align:center; 
        margin:20px; 
        background-color:black; 
        color:white;
        flex: 0 0 210px;
    `;  

    if(payload[i]?.show?.image?.medium!=null) {
    demoImg.src=payload[i].show.image.medium;
    demoCard.appendChild(demoImg);
    } else {
        const imagePlaceholder = document.createElement("div");

        imagePlaceholder.style.cssText = `
            min-width:210px; 
            min-height:295px; 
            color:white;
            background-color:black; 
            font-size:36px;
            
            display:flex;
            justify-content:center;
            align-items:center;
        `;
        imagePlaceholder.textContent="no image available :(";
        demoCard.appendChild(imagePlaceholder);        
    }

    demoName.textContent=payload[i].show.name;
    demoName.style.color="white";

    // #region airDate handle
    // ## wip-log_2026-11-24_18:59                 
    if (payload[i].show.status==="In Development") {
        demoAirTime.textContent="In Development";
    } else {
        demoAirTime.textContent=`(${
            payload[i].show.premiered.slice(0,4)
        } - ${
            (payload[i].show.status==="Running")&&(payload[i].show.ended===null)
            ?"NOW"
            :(payload[i].show.status==="To Be Determined")&&(payload[i].show.ended===null)
            ?"N/A"
            :payload[i].show.ended.slice(0,4)
        })`;
    }
// #endregion

    demoAirTime.style.color="white";
    demoCard.appendChild(demoName);
    demoCard.appendChild(demoAirTime);
    displaySection.appendChild(demoCard);
    demoCard.addEventListener("click",()=>console.log(activeCardData[demoCard.dataset.index]));

    i++;
    }
    if (i===0) console.log('no results la, try something else');
}

function displayPeople (payload) {
    const displaySection = document.querySelector("#display-section");
    displaySection.replaceChildren();
    let i=0;
    while (i<payload.length) {
    const demoCard = document.createElement("div");
    const demoImg = document.createElement("img");
    const demoName = document.createElement("div");

    demoCard.style.cssText = `
        box-sizing: border-box;
        display:flex; 
        flex-direction:column; 
        text-align:center; 
        margin:20px; 
        background-color:black; 
        color:white;
        flex: 0 0 230px;
    `;  
    demoCard.classList.add("hoverable");

    if(payload[i]?.person?.image?.medium!=null) {
    demoImg.src=payload[i].person.image.medium;
    demoCard.appendChild(demoImg);
    } else {
        const imagePlaceholder = document.createElement("div");
        imagePlaceholder.style.cssText = `
            min-width:210px; 
            min-height:295px; 
            color:white;
            background-color:black; 
            font-size:36px;
            
            display:flex;
            justify-content:center;
            align-items:center;
        `;
        imagePlaceholder.textContent="no image available :(";
        demoCard.appendChild(imagePlaceholder);        
    }

    demoName.textContent=payload[i].person.name;
    demoName.style.color="white";
    demoCard.appendChild(demoName);
    displaySection.appendChild(demoCard);

    i++;
    }
    if (i===0) console.log('no results la, try something else');
}