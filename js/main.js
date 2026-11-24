const searchButton = document.querySelector("#search-button");
const searchBox = document.querySelector("#search-box");
const toggleShows = document.querySelector(".toggle-shows");
const togglePeople = document.querySelector(".toggle-people");
const detailsDialog = document.querySelector("#details-dialog");

// #region dummyButton-dialogTrigger
const dialogTrigger = document.querySelector("#dummy");
dialogTrigger.addEventListener("click",()=>detailsDialog.showModal());
// #endregion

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

searchButton.addEventListener("click",async (event)=>{
    event.preventDefault();
    //remember to clear searchbox
    let url = `https://api.tvmaze.com/search/shows?q=${searchBox.value}`;
    console.log(url);
    // const urpPeople =
    // const data = await fetchData(url);
    // displayCards(data);
    // displayCards(await(async()=>{
    //     return await fetchData(url);
    // })()); or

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
    // console.log(data[data.length-1]);
    return data;    
}//add error handling

function displayCards(payload) {
    const displaySection = document.querySelector("#display-section");
    displaySection.replaceChildren();
    // console.log(payload);
    let i=0;
    while (i<payload.length) {
    const demoCard = document.createElement("div");
    const demoImg = document.createElement("img");
    const demoName = document.createElement("div");
    const demoAirTime = document.createElement("div");

    // demoCard.setAttribute( "style", "display:flex; flex-direction:column; text-align:center; margin:20px; background-color:black; color:white;min-width:210px;");
    demoCard.style.cssText = `
        display:flex; 
        flex-direction:column; 
        text-align:center; 
        margin:20px; 
        background-color:black; 
        color:white;
        flex: 0 0 210px;
    `;  // lengthy names stretches the card vertically, a fix is needed
    if(payload[i]?.show?.image?.medium!=null) {
    demoImg.src=payload[i].show.image.medium;
    demoCard.appendChild(demoImg);
    } else {
        const imagePlaceholder = document.createElement("div");
        // imagePlaceholder.setAttribute("style", "min-width:210px; min-height:295px; color:white;background-color:black; text-align:center;");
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
    // demoImg.setAttribute("style", "height:295px; width:210px;");
    demoName.textContent=payload[i].show.name;
    demoName.style.color="white";
    demoAirTime.textContent=`(${
        payload[i].show.premiered.slice(0,4)
    } - ${
        payload[i].show.ended===null
        ?"NOW"
        :payload[i].show.ended.slice(0,4)
    })`;
    demoAirTime.style.color="white";

    // demoCard.appendChild(demoImg); - moved inside image check if
    demoCard.appendChild(demoName);
    demoCard.appendChild(demoAirTime);
    displaySection.appendChild(demoCard);

    i++;
    }
    if (i===0) console.log('no results la, try something else');
}

function displayPeople (payload) {
    const displaySection = document.querySelector("#display-section");
    displaySection.replaceChildren();
    // console.log(payload);
    let i=0;
    while (i<payload.length) {
    const demoCard = document.createElement("div");
    const demoImg = document.createElement("img");
    const demoName = document.createElement("div");
    // const demoAirTime = document.createElement("div");

    // demoCard.setAttribute( "style", "display:flex; flex-direction:column; text-align:center; margin:20px; background-color:black; color:white;min-width:210px;");
    demoCard.style.cssText = `
        display:flex; 
        flex-direction:column; 
        text-align:center; 
        margin:20px; 
        background-color:black; 
        color:white;
        flex: 0 0 210px;
    `;  // lengthy names stretches the card vertically, a fix is needed
    if(payload[i]?.person?.image?.medium!=null) {
    demoImg.src=payload[i].person.image.medium;
    demoCard.appendChild(demoImg);
    } else {
        const imagePlaceholder = document.createElement("div");
        // imagePlaceholder.setAttribute("style", "min-width:210px; min-height:295px; color:white;background-color:black; text-align:center;");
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
    // demoImg.setAttribute("style", "height:295px; width:210px;");
    demoName.textContent=payload[i].person.name;
    demoName.style.color="white";
    // demoAirTime.textContent=`(${
    //     payload[i].show.premiered.slice(0,4)
    // } - ${
    //     payload[i].show.ended===null
    //     ?"NOW"
    //     :payload[i].show.ended.slice(0,4)
    // })`;
    // demoAirTime.style.color="white";

    // demoCard.appendChild(demoImg); - moved inside image check if
    demoCard.appendChild(demoName);
    // demoCard.appendChild(demoAirTime);
    displaySection.appendChild(demoCard);

    i++;
    }
    if (i===0) console.log('no results la, try something else');
}