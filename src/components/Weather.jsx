import { useContext, useEffect, useState } from "react"
import { MyContext } from "../App"; 

const API_KEY = "b5b1dc1df807046e6e830edfbde4fa4b";
export default function Weather() {
    const { darkmode, setdarkmode } = useContext(MyContext)
    const [city, setCity] = useState(() => {
        const saved = localStorage.getItem("city")
        return saved ? JSON.parse(saved) : ""
    })
    const [weather, setWeather] = useState(null)
    const [error, setError] = useState("")
    useEffect(() => {
        localStorage.setItem("city", JSON.stringify(city))
    }, [city])
    useEffect(() => {
        if (city) {
            getweather()
        }
    }, [])

    const getweather = async () => {
        if (!city) {
            setWeather(null)
            setError("please enter a city")
            return;
        }
        try {
            const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);

            const data = await res.json();

            if (data.cod == 200) {
                setWeather(data)
                setError("")
            }
            else {
                setWeather(null)
                setError(data.message);
            }
        }

        catch (err) {
            setError("something went wrong");
            setWeather(null)
        }
    }

    return (
        <div className="search-bar">
            <h1> ☀️Weather App</h1>
            <div className="top-rect" >
                <input type="text"
                    placeholder="Enter a city"
                    onKeyDown={(e) => {
                        if (e.key == "Enter") {
                            getweather()
                        }
                    }}
                    value={city}

                    onChange={(e) => { setCity(e.target.value) }}
                />
                <button onClick={getweather} >Submit</button>

            </div>

            {weather && (
                <div className="temp-box">
                    <p>🌡️ Temp: {weather.main.temp} °C</p>
                    <p>☁️ Weather: {weather.weather[0].description}</p>
                    <p>🥵 Feels like:{weather.main.feels_like} °C</p>
                    <p>💧 Humidity: {weather.main.humidity}%</p>
                    <p>🌍 Location: {weather.name}, {weather.sys.country}</p>
                </div>
            )}

            {error && <p style={{ color: "red" }}>{error}</p>}

        </div>
    )
}
