// Parameters: name(str)-required, count(int), format(str), language(str) ...
const _GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search"
const _OPEN_METEO_URL = "https://api.open-meteo.com/v1/forecast"

const getCoordinates = async cityName => {
  try {
    // collect query params
    const format = "format=json"
    const language = "language=en"
    const count = "count=1"
    const params = `?name=${cityName}&${count}&${language}&${format}`

    const url = _GEOCODING_URL + params // create full url

    const response = await fetch(url)
    const resObj = await response.json()

    // [latitude, longitude]
    const coordinates = [resObj["results"][0].latitude, resObj["results"][0].longitude]

    return coordinates
  } catch (err) {
    console.error("Error with fetching coordinates:", err)
  }
}

const getWeatherInfo = async cityName => {
  try {
    const [latitude, longitude] = await getCoordinates(cityName)
    // const temperatureUnit = 'temperature_unit='

    const params = `latitude=${latitude}&longitude=${longitude}`
    const url = _OPEN_METEO_URL + "?" + params

    const request = await fetch(url)
    const response = await request.json()

    console.log(response)

    // return data
  } catch (err) {
    console.error("Error occurred while fetching wether info: ", err)
  }
}

// Display the current temperature, weather condition, and an
// image representing the weather condition in the container
// element

document.addEventListener("DOMContentLoaded", () => {
  const weatherForm = document.getElementById("weather-form")
  const locationInput = document.getElementById("location-input")
  const weatherContainer = document.getElementById("weather-container")
  const searchButton = document.getElementById("search-btn")

  searchButton.addEventListener("click", e => {
    e.preventDefault()

    // get value from input field
    const location = locationInput.value.trim()

    const weatherInfo = getWeatherInfo(location)

    // check if there is any input
    if (location) {
      // make shore that nothing is in the container
      weatherContainer.textContent = ""

      const wetherContentBox = document.createElement("div")
      wetherContentBox.style.padding = "1rem"
      wetherContentBox.style.background = "#f8fafc"
      wetherContentBox.style.borderRadius = "8px"

      const cityHeading = document.createElement("h3")
      cityHeading.textContent = location // safe from XSS!
      cityHeading.style.margin = "0.5rem 0"

      wetherContentBox.append(cityHeading)

      weatherContainer.appendChild(wetherContentBox)

      // clear input upon the completion
      locationInput.value = ""
    }
  })
})
