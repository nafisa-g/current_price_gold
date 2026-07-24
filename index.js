const colorPicker = document.getElementById("color-picker")
const dropDown = document.getElementById("drop-down-el")
const getColourEl = document.getElementById("get-colour-el")
const colorsContainer = document.getElementById("colors-container")


getColourEl.addEventListener("click",function(){
    const mode = dropDown.value;
    console.log(mode)

    const color = colorPicker.value.replace("#","")
    console.log(color)


    fetch(`https://www.thecolorapi.com/scheme?hex=${color}&mode=${mode}&count=5`)
    .then(response  => response.json())
    .then(data => {

    console.log(data)

    colorsContainer.innerHTML = ""

    data.colors.forEach(function(color){

        colorsContainer.innerHTML += `
            <div
                style="
                    background:${color.hex.value};
                    width:80px;
                    height:300px;
                    display:inline-block;
                ">
            </div>
        `
    })
    })
    })
