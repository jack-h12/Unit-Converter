const inputEl = document.getElementById("input-box")
const convertBtnEl = document.getElementById("convert-btn")
const lengthEl = document.getElementById("length")
const volumeEl = document.getElementById("volume")
const massEl = document.getElementById("mass")

convertBtnEl.addEventListener("click", function() {
    let feet = inputEl.value * 3.281
    let meters = inputEl.value / 3.281
    lengthEl.textContent = `${inputEl.value} meters = ${feet.toFixed(3)} feet | ${inputEl.value} feet = ${meters.toFixed(3)} meters`

    let gallons = inputEl.value * 0.264
    let liters = inputEl.value / 0.264
    volumeEl.textContent = `${inputEl.value} liters = ${gallons.toFixed(3)} gallons | ${inputEl.value} gallons = ${liters.toFixed(3)} liters`

    let pounds = inputEl.value * 2.204
    let kilos = inputEl.value / 2.204
    massEl.textContent = `${inputEl.value} kilos = ${pounds.toFixed(3)} pounds | ${inputEl.value} pounds = ${kilos.toFixed(3)} kilos`
})

