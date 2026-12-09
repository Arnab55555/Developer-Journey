const form = document.querySelector("form")
// console.log(form)

form.addEventListener("submit", function(e){
    e.preventDefault()
    const height = parseInt(document.querySelector("#height").value)
    const weight = parseInt(document.querySelector("#weight").value)

    if(height ===" " || height == 0 || isNaN(height)){
        form.querySelector("#result-labl").innerHTML = `<span>Provide valid height</span>`
    }
    else if (weight === " " || weight == 0 || isNaN(weight) ){
        form.querySelector("#result-labl").innerHTML = `<span>Provide valid weight</span>`
    }
    else{
        form.querySelector("#result-labl").innerHTML = `<span> Result: ${(weight/(height * height) * 10000).toFixed(2)} </span>`
    }
})
