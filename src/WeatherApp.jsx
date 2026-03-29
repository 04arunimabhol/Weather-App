import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function Weatherapp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Place",
        temp: 30.05,
        tempMin: 30.05,
        tempMax: 30.05,
        humidity: 35,
        feelsLike: 29.22,
        weather: "few clouds",
        wind: 3.6,
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    };

    return (
        <div style={{textAlign: "center"}}>
            <h1>🌦️ Weather App </h1>
            <SearchBox updateInfo={updateInfo}/>
            {weatherInfo && <InfoBox info={weatherInfo} />}
        </div>
    );
}