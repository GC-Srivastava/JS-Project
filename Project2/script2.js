const form = document.querySelector("form");
form.addEventListener("submit", function (e) {
    e.preventDefault()
    const height = parseFloat(document.querySelector("#height").value)
    const weight = parseFloat(document.querySelector("#weight").value)
    const result = document.querySelector("#result")

    if (height === "" || height < 0 || isNaN(height)) {
        result.innerHTML = `please give a valid height${height}`;
        // result.innerHTML=`$(height)`;
    } else if (weight === "" || weight < 0 || isNaN(weight)) {
        result.innerHTML = `please give a valid weight${weight}`;
        // result.innerHTML=`$(weight)`;
    }
    else {
        const bmi = (weight / ((height * height) / 10000))
        //    show the result
        result.innerHTML = `<span> ${bmi} </span>`

        if (bmi < 18.9) {
            result.innerHTML = `${bmi.toFixed(2)}--UNDER WEIGHT`
        }
        else if (bmi <= 24.9) {
            result.innerHTML = `${bmi.toFixed(2)}--NORMAL RANGE`
        }
        else {
            result.innerHTML = `${bmi.toFixed(2)}--OVER WEIGHT`

        }
    }

});