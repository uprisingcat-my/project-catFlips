const searchButton = document.querySelector("#search-button");
const searchBox = document.querySelector("#search-box");
searchButton.addEventListener("click",async (event)=>{
    event.preventDefault();
    //remember to clear searchbox
    const url = `https://api.tvmaze.com/search/shows?q=${searchBox.value}`;
    console.log(url);
    // const data = await fetchData(url);
    // displayCards(data);
    // displayCards(await(async()=>{
    //     return await fetchData(url);
    // })()); or
    displayCards(await fetchData(url));
});

async function fetchData(link) {
    const response = await fetch(link);
    const data = await response.json();
    // console.log(data[data.length-1]);
    return data;    
}

function displayCards(payload) {
    const displaySection = document.querySelector("#display-section");
    displaySection.replaceChildren();
    let i=0;
    while (i<payload.length) {
    const demoCard = document.createElement("div");
    const demoImg = document.createElement("img");
    const demoName = document.createElement("div");
    const demoAirTime = document.createElement("div");

    demoCard.setAttribute("style", "display:flex; flex-direction:column; text-align:center; margin:20px; background-color:black; color:white;");
    demoImg.style.maxWidth="210px;"
    if(payload[i]?.show?.image?.medium!=null) {
    demoImg.src=payload[i].show.image.medium;
    } else {
        // const imagePlaceholder = document.createElement("div");
        // imagePlaceholder.setAttribute("style", "max-width:210px; max-height:295px; background-color:black; text-align:center;");
        // imagePlaceholder.textContent="no image available";
        // demoImg.replaceWith(imagePlaceholder);        
    }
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