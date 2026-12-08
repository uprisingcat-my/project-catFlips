const searchButton = document.querySelector("#search-button");
const searchBox = document.querySelector("#search-box");
const toggleShows = document.querySelector(".toggle-shows");
const togglePeople = document.querySelector(".toggle-people");
const authentication = document.querySelector(".menu-items-nav");
const footerItems = document.querySelector(".footer-items");
const descriptionDialog = document.querySelector("#description-dialog");
const detailsClose = document.querySelectorAll(".details-close");
let activeCardData = [];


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

// #region searchButton

searchButton.addEventListener("click",async (event)=>{
    event.preventDefault();
    let url = `https://api.tvmaze.com/search/shows?q=${searchBox.value}`;
    if(togglePeople.classList.contains("selected")) {
        url = `https://api.tvmaze.com/search/people?q=${searchBox.value}`;
        const data = await fetchData(url, "main");
        if (data!=="fetch-failed") {
            displayPeople(data, searchBox.value);
        }
    } else {
        const data = await fetchData(url, "main");
        if (data!=="fetch-failed") {
            displayShows(data, searchBox.value);
        }
    }
});

// #endregion

// #region footerItems - about/contact

footerItems.addEventListener("click", (event)=>{
    const wrapper = document.querySelector(".wrapper-descriptiondialog");
        wrapper.replaceChildren();
    descriptionDialog.classList.add("styled-description");
    const descriptionTitle = document.createElement("h2");
    const description = document.createElement("p");
    if (event.target.classList.contains("about")) {
        descriptionTitle.textContent = "catFlips";
        description.textContent = "CatFlips is a minimalist TV show discovery platform that makes finding your next show simple and enjoyable. Explore television content through a clean, straightforward interface without unnecessary distractions. Show information is sourced from the TVMaze API.";
    } else if (event.target.classList.contains("contact")) {
        descriptionTitle.textContent = "Get in Touch";
        description.textContent = "CatFlips is an independent web development project currently under development.A dedicated contact channel may be introduced in the future.";
    } else return;
    wrapper.appendChild(descriptionTitle);
    wrapper.appendChild(description);

    descriptionDialog.showModal();
});

// #endregion

// #region authentication-login/register
authentication.addEventListener("click", (event)=>{
    const wrapper = document.querySelector(".wrapper-descriptiondialog");
        wrapper.replaceChildren();
    descriptionDialog.classList.remove("styled-description");
    const descriptionTitle = document.createElement("h2");
    const description = document.createElement("p");
    descriptionTitle.textContent=`${
        event.target.classList.contains("login")===true
        ?"Login"
        :"Register"
    } functionality is unavailable.`;
    description.textContent = `${
        event.target.classList.contains("login")===true
        ?"Login"
        :"Register"
    } feature may be introduced in a future update as the project develops.`;
    wrapper.appendChild(descriptionTitle);
    wrapper.appendChild(description);
    descriptionDialog.showModal();
});

// #endregion

// #region closeButton-dialogs

detailsClose.forEach((closeButton)=>{
    closeButton.addEventListener("click", (event)=>{
    event.target.closest("dialog").close();
    });
});

//#endregion

// #region fetchFunction

async function fetchData(link, caller) {
    try {
        const response = await fetch(link);
        if (!response.ok) {
            if (response.status === 429) {
                throw new Error("Too many requests - Please try again later");
            } else if (response.status >= 500) {
                throw new Error("Server error :(");
            } else {
                throw new Error("Unexpected error :(");
            }
        }
        const data = await response.json();
        return data;    
    } catch(error) {
        if (caller === "main") {
            if (error instanceof TypeError) {
                document.querySelector(".section-title").textContent = "Please check your internet connection :(";
            } else {
                document.querySelector(".section-title").textContent = error.message;
            }
        }
        return "fetch-failed";
    }
}

// #endregion

// #region payloadPopulation

    // #region showCard-population

function displayShows(payload, searchString) {
    const displaySectionContainer=document.querySelector("#display-section-container");
    const displaySection = document.querySelector(".display-section");
        displaySection.replaceChildren();
    const sectionTitle = document.querySelector(".section-title");
        sectionTitle.textContent = "";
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

    demoCard.classList.add("demo-card");
    demoAirTime.classList.add("demo-card-date");

    if(payload[i]?.show?.image?.medium!=null) {
        demoImg.src=payload[i].show.image.medium;
        demoCard.appendChild(demoImg);
    } else {
        const imagePlaceholder = document.createElement("div");

        imagePlaceholder.classList.add("placeholder-image");
        imagePlaceholder.textContent="no image available :(";
        demoCard.appendChild(imagePlaceholder);        
    }

    demoName.textContent=payload[i].show.name;
    demoName.style.color="white";

    // #region airDate handle
        //#region airDate handle-previous version
    // ## wip-log_2026-11-24_18:59                 
    // if (payload[i].show.status==="In Development") {
    //     demoAirTime.textContent="In Development";
    // } else {
    //     demoAirTime.textContent=`(${
    //         payload[i].show.premiered===null
    //         ?"N/A"
    //         :payload[i].show.premiered.slice(0,4)
    //     } - ${
    //         (payload[i].show.status==="Running")&&(payload[i].show.ended===null)
    //         ?"NOW"
    //         :(payload[i].show.status==="To Be Determined")&&(payload[i].show.ended===null)
    //         ?"N/A"
    //         :payload[i].show.ended.slice(0,4)
    //     })`;
    // }
        //#endregion
    //## wip-log_2026-11-28_08:41       
    if (payload[i].show.status==="In Development") {
        demoAirTime.textContent="In Development";
    } else if (payload[i].show.status==="Running") {
        if (payload[i].show.premiered===null&&payload[i].show.ended===null) {
            demoAirTime.textContent="Running";
        } else {
            demoAirTime.textContent=`(${
                payload[i].show.premiered===null
                ?"N/A"
                :payload[i].show.premiered.slice(0,4)
            }-${
                "NOW"
            })`;
        }
    } else if (payload[i].show.status==="Ended") {
        if (payload[i].show.premiered===null&&payload[i].show.ended===null) {
            demoAirTime.textContent="Ended";
        } else {
            demoAirTime.textContent=`(${
                payload[i].show.premiered===null
                ?"N/A"
                :payload[i].show.premiered.slice(0,4)
            }-${
                payload[i].show.ended===null
                ?"N/A"
                :payload[i].show.ended.slice(0,4)
            })`;
        }
    } else {
        if (payload[i].show.premiered===null&&payload[i].show.ended===null) {
            demoAirTime.textContent="Dates: N/A";
        } else {
            demoAirTime.textContent=`(${
                payload[i].show.premiered===null
                ?"N/A"
                :payload[i].show.premiered.slice(0,4)
            }-${
                payload[i].show.ended===null
                ?"N/A"
                :payload[i].show.ended.slice(0,4)
            })`;
        }
    }
// #endregion

    demoAirTime.style.color="white";
    demoCard.appendChild(demoName);
    demoCard.appendChild(demoAirTime);
    demoCard.addEventListener("click",()=>{
        displayShowDialog(demoCard);
    });
    sectionTitle.textContent = `Results for: ${searchString}`;
    displaySection.appendChild(demoCard);

    i++;
    }
    if (i===0) sectionTitle.textContent = "No results found :(";
    displaySectionContainer.focus({preventScroll: true});
    displaySectionContainer.scrollIntoView({behavior: "smooth", block: "start"});
}

//#endregion

    //#region  peopleCard-population

function displayPeople (payload, searchString) {
    const displaySectionContainer=document.querySelector("#display-section-container");
    const displaySection = document.querySelector(".display-section");
        displaySection.replaceChildren();
    const sectionTitle = document.querySelector(".section-title");
        sectionTitle.textContent = "";
    activeCardData = payload;
    
    let i=0;
    while (i<payload.length) {
    const demoCard = document.createElement("div");
    const demoImg = document.createElement("img");
    const demoName = document.createElement("div");

    demoCard.classList.add("demo-card");
    demoCard.dataset.index=i;

    if(payload[i]?.person?.image?.medium!=null) {
        demoImg.src=payload[i].person.image.medium;
        demoCard.appendChild(demoImg);
    } else {
        const imagePlaceholder = document.createElement("div");
        imagePlaceholder.classList.add("placeholder-image");
        imagePlaceholder.textContent="no image available :(";
        demoCard.appendChild(imagePlaceholder);        
    }

    demoName.textContent=payload[i].person.name;
    demoName.style.color="white";
    demoCard.appendChild(demoName);
    demoCard.addEventListener("click",()=>displayPeopleDialog(demoCard));
    sectionTitle.textContent = `Results for: ${searchString}`;
    displaySection.appendChild(demoCard);


    i++;
    }
    if (i===0) sectionTitle.textContent = "No results found :(";

    displaySectionContainer.focus({preventScroll: true});
    displaySectionContainer.scrollIntoView({behavior: "smooth", block: "start"});
}
    //#endregion

// #endregion

// #region parse-summaryText

function parse(text) {
    if (text==null||text=="") return " N/A";
    const parser = new DOMParser();
    const parsedDocument = parser.
    parseFromString(text,"text/html");
    return parsedDocument.body.textContent.trim();
}

// #endregion

// #region showDialog

function displayShowDialog(demoCard) {
    const details = document.querySelector("#show-details-dialog");
    const imgBox = document.querySelector(".img-box-showdetails");
    const rating = document.querySelector(".rating-showdetails");
        rating.textContent = "rating: ";
    const name = document.querySelector(".summary-box-showdetails .name");
        name.textContent = "-";
    const img = document.createElement("img");
        imgBox.replaceChildren();
    const summaryText = document.querySelector(".summary-box-showdetails .summary-text");
        summaryText.textContent = "-";
    const genreBox = document.querySelector(".genre-box");
        genreBox.replaceChildren();
    const showStatus = document.querySelector(".show-status");
        showStatus.textContent="";
    const showPremiere = document.querySelector(".show-premiere");
        showPremiere.textContent="";
    const showRuntime = document.querySelector(".show-runtime");
        showRuntime.textContent="";
    const showNetwork = document.querySelector(".show-network");
        showNetwork.textContent="";
    const castList = document.querySelector(".cast-list");
        castList.replaceChildren();

        
    const showdata = activeCardData[demoCard.dataset.index];
    const urlShowCast = `https://api.tvmaze.com/shows/${showdata.show.id}/cast`;
    
    console.log(showdata);

    if(showdata.show?.image?.medium!=null) {
        img.src=showdata.show.image.medium;
        imgBox.appendChild(img);
    } else {
        const imagePlaceholder = document.createElement("div");

        imagePlaceholder.classList.add("placeholder-image");
        imagePlaceholder.textContent="no image available :(";
        imgBox.appendChild(imagePlaceholder);        
    }

    rating.textContent = `rating: ${
        showdata.show?.rating?.average===null
        ?"N/A"
        :showdata.show.rating.average
    }`;
    name.textContent = `${showdata.show.name}`;
    summaryText.textContent = `${parse(showdata.show.summary)}`;

      // #region genre-loop | null-handle        
    let i=0;
    while(i<showdata.show.genres.length) {
        const div = document.createElement("div");
        div.classList.add("pill","in-modal");
        div.textContent = `${showdata.show.genres[i]}`;
        genreBox.appendChild(div);
        i++;
    }
    if(i===0) genreBox.textContent="N/A";
    // #endregion
    
    showStatus.textContent=showdata.show.status;
    showPremiere.textContent=showdata.show.premiered;
    showdata.show.premiered===null
    ?showPremiere.textContent="N/A"
    :showPremiere.textContent=`${showdata.show.premiered}`;
    showdata.show.runtime===null
    ?showRuntime.textContent="N/A"
    :showRuntime.textContent=`${showdata.show.runtime}  minutes`;
    if (showdata.show?.network===null) {
        if (showdata.show?.webChannel!==null) {
            showNetwork.textContent=`${showdata.show.webChannel.name}`;
        } else {
            showNetwork.textContent="N/A";
        }
    } else {
        showNetwork.textContent=`${showdata.show.network.name}`;
    }

       // #region castRecord-gen_asyncfunction

       //wip-log_2026-11-28_10:03

    (async (url)=>{
        const castData = await fetchData(url, "sub");
        if (castData !== "fetch-failed") {
            i=0;
            while(i<castData.length) {
                const castRecord = document.createElement("li");
                const actorName = document.createElement("span");
                    actorName.style.fontWeight = 700;
                    actorName.textContent = castData[i].person.name;
                const characterName = document.createElement("span");
                    characterName.style.fontStyle ="italic";
                    characterName.textContent = ` as ${castData[i].character.name}`;
                castRecord.append(actorName, characterName);
                castList.appendChild(castRecord);
                i++;
            }
            if (i===0) {
                const castRecord = document.createElement("li");
                castRecord.textContent="N/A";
                castList.appendChild(castRecord);
            }
        } else {
            const castRecord = document.createElement("li");
            castRecord.textContent="Failed to fetch :(";
            castList.appendChild(castRecord);
        }
    })(urlShowCast);

        //#endregion

    details.showModal();
    imgBox.focus();
}

// #endregion

// #region peopleDialog

function displayPeopleDialog(demoCard) {
    const details = document.querySelector("#people-details-dialog");
    const imgBox = document.querySelector(".img-box-peopledetails");
        imgBox.replaceChildren();
    const img = document.createElement("img");
    const name = document.querySelector(".details-box-peopledetails .name");
        name.textContent="Name: -"
    const gender = document.querySelector(".details-box-peopledetails .gender");
        gender.textContent="Gender: -";
    const dob = document.querySelector(".details-box-peopledetails .dob");
        dob.textContent="Date of Birth: -";
    const country = document.querySelector(".details-box-peopledetails .country");
        country.textContent="Country: -";
    const castCreditsList = document.querySelector(".castcredit-list");
        castCreditsList.replaceChildren();

    const peopleData = activeCardData[demoCard.dataset.index];
    const urlPeopleCastCredits = `https://api.tvmaze.com/people/${peopleData.person.id}/castcredits`;

    if (peopleData.person?.image?.medium!=null) {
        img.src = peopleData.person.image.medium;
        imgBox.appendChild(img);
    } else {
        const imagePlaceholder = document.createElement("div");

        imagePlaceholder.classList.add("placeholder-image");
        imagePlaceholder.textContent="no image available :(";
        imgBox.appendChild(imagePlaceholder);  
    }
    name.textContent = peopleData.person.name;
    peopleData.person?.gender!=null
    ?gender.textContent=`Gender: ${peopleData.person.gender}`
    :gender.textContent="Gender: N/A";
    peopleData.person?.birthday!=null
    ?dob.textContent=`Date of Birth: ${peopleData.person.birthday}`
    :dob.textContent="Date of Birth: N/A";
    peopleData.person?.country?.name!=null
    ?country.textContent=`Country: ${peopleData.person.country.name}`
    :country.textContent="Country: N/A";

        //#region castcreditrecords-gen_asyncfunction
    (async (url)=>{
        const castCreditData = await fetchData(url, "sub");
        if (castCreditData !== "fetch-failed") {
            let i = 0;
            while (i<castCreditData.length) {
                const castCreditRecord = document.createElement("li");
                const showTitle = document.createElement("span");
                    showTitle.style.fontWeight=700;
                    showTitle.textContent=castCreditData[i]._links.show.name;
                const characterName = document.createElement("span");
                    characterName.style.fontStyle="italic";
                    characterName.textContent=` - ${castCreditData[i]._links.character.name}`;
                castCreditRecord.append(showTitle,characterName);
                castCreditsList.appendChild(castCreditRecord);
                i++;
            }
            if (i===0) {
                const castCreditRecord = document.createElement("li");
                castCreditRecord.textContent = "N/A";
                castCreditsList.appendChild(castCreditRecord);
            }
        } else {
            const castCreditRecord = document.createElement("li");
            castCreditRecord.textContent = "Failed to fetch :(";
            castCreditsList.appendChild(castCreditRecord);
        }
    })(urlPeopleCastCredits);
        //#endregion

    console.log(peopleData);
    details.showModal();
    imgBox.focus();
}

// #endregion