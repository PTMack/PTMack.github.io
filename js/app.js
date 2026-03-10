const strBaseUrl = 'https://api.open-meteo.com/v1/forecast?latitude=36.17&longitude=-85.5&daily=weather_code,sunrise,daylight_duration,sunset,sunshine_duration,temperature_2m_min,temperature_2m_max,apparent_temperature_max,apparent_temperature_min,wind_speed_10m_max,wind_gusts_10m_max&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,visibility,wind_speed_10m,soil_temperature_0cm,soil_temperature_6cm,uv_index,is_day&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_direction_10m,is_day,wind_speed_10m,precipitation,weather_code,cloud_cover&timezone=America%2FChicago&forecast_days=1&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch'

//Used this website as template: https://www.geeksforgeeks.org/javascript/how-to-use-the-javascript-fetch-api-to-get-data/
fetch(strBaseUrl)
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        console.log(data)

        document.getElementById("txtTempData").innerText = data.current.apparent_temperature
        document.getElementById("txtHumidData").innerText = data.current.relative_humidity_2m
        
        //Plan out how to determine what type of climate is going on
        //This website (https://opensnow.com/news/post/what-does-the-probability-of-precipitation-mean-exactly) says that just 0.01 inches of rain counts as raining
        //So this will be our baseline; Essentially, start with big changes like "is it raining", and then move to more specific items like "cloud coverage"
        
        //Checks if its raining
        if (data.current.precipitation >= .01){
            //Sun showers
            if(data.current.cloud_cover <= 30){
                document.querySelector("#imgConditions").src = "weather-img/sunny-rain.png"
                document.querySelector("#imgConditions").alt = "Sunny With Rain"
                document.querySelector("#txtClimateData").innerText = "Sun Showers"
                
            }
            //Partially Cloud Storms
            else if(data.current.cloud_cover <= 60){
                document.querySelector("#imgConditions").src = "weather-img/sunny-heavy-rain.png"
                document.querySelector("#imgConditions").alt = "Partially Cloudy Showers"
                document.querySelector("#txtClimateData").innerText = "Partially Cloudy Showers"
            }
            //Fully Cloud Storms
            else{
                document.querySelector("#imgConditions").src = "weather-img/basic-fluffy-cloud-rain.png"
                document.querySelector("#imgConditions").alt = "Cloudy Showers"
                document.querySelector("#txtClimateData").innerText = "Cloudy Storms"
            }
        }
        else{
            if(data.current.cloud_cover <= 30){
                document.querySelector("#imgConditions").src = "weather-img/sun.png"
                document.querySelector("#imgConditions").alt = "Sunny With Clear Skies"
                document.querySelector("#txtClimateData").innerText = "Clear Skies"
            }
            //Partially Cloud Day
            else if(data.current.cloud_cover <= 60){
                document.querySelector("#imgConditions").src = "weather-img/basic-cloud-sunny.png"
                document.querySelector("#imgConditions").alt = "Partially Cloudy Skies"
                document.querySelector("#txtClimateData").innerText = "Partially Cloudy"
            }
            //Fully Cloud Storms
            else{
                document.querySelector("#imgConditions").src = "weather-img/basic-cloud.png"
                document.querySelector("#imgConditions").alt = "Fully Cloudy Skies"
                document.querySelector("#txtClimateData").innerText = "Cloudy Skies"
            }
        }
        })
    //Catch here just catches the error and throws it back
    .catch(error => console.error('Error:', error));
