function dummyCards() {
    const displaySection = document.querySelector("#display-section");
    let i=0;
    while (i<20) {
    const dummyCard = document.createElement("div");
    const dummyImg = document.createElement("div");
    const dummyName = document.createElement("div");
    const dummyAirTime = document.createElement("div");

    dummyCard.setAttribute("style", "display:flex; flex-direction:column; text-align:center; margin:20px;");
    dummyImg.setAttribute("style", "height:295px; width:210px; background-color:#4258D5;");
    dummyName.textContent="############";
    dummyName.style.color="white";
    dummyAirTime.textContent="(#### - ####)";
    dummyAirTime.style.color="white";

    dummyCard.appendChild(dummyImg);
    dummyCard.appendChild(dummyName);
    dummyCard.appendChild(dummyAirTime);
    displaySection.appendChild(dummyCard);

    i++;
    }
}

dummyCards();