
   const btnSearch = document.getElementById("btn_search");
   const btnClear = document.getElementById("btn_clear");
// function to toggle OFF the hidden class in element
   function show(element)
    {
       if(element.classList.contains("hidden")){
        element.classList.toggle("hidden");
       }
    }

// function to toggle ON the hidden class in element
    function hide(element)
    {
       if(!element.classList.contains("hidden")){
        element.classList.toggle("hidden");
       }
    }
// clear Search list
    function resetSearch(){
        const recoList = document.getElementById("recommendation_list");
        try{
            let length = recoList.childNodes.length;
            if(length>=1)
            for (let i=0; i<length;i++){
                recoList.removeChild(recoList.lastElementChild);
            }
        }
        catch(error)
        {

        }
        hide(recoList.parentNode);
    }

// function to add A recommendation to the list
 function addRecommendation(recommendation){
        const recoList = document.getElementById("recommendation_list");
        let recoLi = document.createElement("li");
        let recoName = document.createElement("h4");
        recoName.innerText = recommendation.name;
        let recoImg = document.createElement("img");
        recoImg.src = recommendation.imageUrl;
        let recoDesc = document.createElement("p");
        recoDesc.innerText = recommendation.description;

        //append to the list item in Order then append to list
        recoLi.appendChild(recoImg);
        recoLi.appendChild(recoName);
        recoLi.appendChild(recoDesc);

        recoList.appendChild(recoLi);

        show(recoList.parentNode);
    }
// function to get the recommendation from the json file
function getRecommendation(){
    const searchValue = document.getElementById("search_content").value.trim().toLowerCase();
    if(!searchValue == "" && isNaN(searchValue)){
        const apiUrl = "./travel_recommendation.json";
        fetch(apiUrl).then(response => response.json())
        .then(data => {
            const countries = data.countries.find(item => item.name.toLowerCase() === searchValue);
            let other = false;
            let allc;
            if(searchValue === "beaches" || searchValue === "beach")
            {
                other = data.beaches;
            }
            else if(searchValue === "temples" || searchValue === "temple")
            {
                other = data.temples;
            }
            else if(searchValue === "country" || searchValue === "countries")
            {
                allc = data.countries;
            }
                

            if(countries){
                countries.cities.forEach(element => {
                    addRecommendation(element);
                });
            }
            else if(allc){
                allc.forEach(elements => {
                    elements.cities.forEach(element => {
                    addRecommendation(element);
                    });
                });
            }
            else if(other){
                other.forEach(element => {
                    addRecommendation(element);
                });
            }
            else{
                resetSearch();
            }
        })
    }
    else{
        window.alert("Please enter a word before searching")
    }




}

btnSearch.addEventListener('click', getRecommendation);
btnClear.addEventListener('click', resetSearch);

