import InfoBox from './InfoBox';
import Search from './Search';
import { useState } from 'react';
import './WeatherApp.css';

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        temp: 25.53,
        temp_min: 24.66,
        temp_max: 29.46,
        humidity: 47,
        weather: "Haze",
        feels_like: 24.99,
    })

    let updateInfo = (newinfo) => {
        setWeatherInfo(newinfo);
    }

    return (
        <div className="weatherAppContainer">
            <div className="weatherAppContent">
                <div className="headerSection">
                    <h1 className="appTitle">⛅ Weather Forecast</h1>
                    <p className="appSubtitle">Get real-time weather updates for any location</p>
                </div>
                <Search updateInfo={updateInfo} />
                <InfoBox info={weatherInfo} />
            </div>
        </div>
    )
}