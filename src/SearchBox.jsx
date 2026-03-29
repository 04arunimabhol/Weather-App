import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import './SearchBox.css';
import { useState } from 'react';

export default function SearchBox({updateInfo}) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    const apiKey = import.meta.env.VITE_API_KEY;
    const apiURL = import.meta.env.VITE_API_URL;

    let getWeatherInfo = async () => {
        try {
            let response = await fetch(`${apiURL}?q=${city}&appid=${apiKey}&units=metric`);
            let jsonResponse = await response.json();
            let result = {
                city: city,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description,
                wind: jsonResponse.wind.speed
            }
            return result;
        }catch(err) {
            throw err;
        }
        
    };

    let handleChange = (event) => {
        setCity(event.target.value);
    };

    let handleSubmit = async (evt) => {
        try {
            evt.preventDefault();
            let newInfo = await getWeatherInfo();
            updateInfo(newInfo);
            setCity("");
        }catch(err) {
            setError(true);
            updateInfo(null);
        }
        
    }

    return (
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined"  required  value={city} onChange={handleChange}/>  &nbsp;
                <Button variant="contained" type='submit'startIcon={<SearchIcon />} >Search</Button>
                <div>
                    {error && <p style={{color:"red"}}>No Such Place Found!</p>}
                </div>
                
            </form>
        </div>
    );
}

