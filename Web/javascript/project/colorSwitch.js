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
                body.style.backgroundColor = e.target.id
                break;
            case "green":
                body.style.backgroundColor = e.target.id
                break;
            case "blue":
                body.style.backgroundColor = e.target.id
                break;
            case "yellow":
                body.style.backgroundColor = e.target.id
                break;
            default:
                body.style.backgroundColor = "white"

        }
    })
})