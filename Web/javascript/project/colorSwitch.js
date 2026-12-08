const body = document.querySelector("body")
// console.log(body)

const buttons = document.querySelectorAll(".btn")
// console.log(buttons)

buttons.forEach(function (button) {
    button.addEventListener('click', function (e){
        // console.log(e)
        // console.log(e.target)
        switch(e.target.id){
            case "red":
                body.style.backgroundColor = "red"
                break;
            case "green":
                body.style.backgroundColor = "green"
                break;
            case "blue":
                body.style.backgroundColor = "blue"
                break;
            case "yellow":
                body.style.backgroundColor = "yellow"
                break;
            default:
                body.style.backgroundColor = "white"

        }
    })
})