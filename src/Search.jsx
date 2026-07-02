import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './Search.css';
import {useState} from 'react';

export default function Search({updateInfo}) {
    let [city,setCity] = useState("");
    let [error,setError] = useState(false);
    
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "2efa75c3d8431eb7afd679552beab91f";

    let getWeatherInfo = async() => {
        try {
            let response = await fetch (
                `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
            );
            let jsonResponse = await response.json();
            console.log(jsonResponse);
            let result = {
                city: city,
                temp: jsonResponse.main.temp,
                temp_min: jsonResponse.main.temp_min,
                temp_max: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                weather: jsonResponse.weather[0].main,
                feels_like: jsonResponse.main.feels_like,
                description: jsonResponse.weather[0].description,
                icon: jsonResponse.weather[0].icon
            }
            console.log(result);
            return result;
        } catch (err) {
            setError(true);
            throw err;
        }
    };

    let handleChange = (event) =>{
        setCity(event.target.value);
    }

    let handleSubmit = async (event) =>{
        try{
        event.preventDefault();
        console.log(city);
        setCity("");
        let newinfo = await getWeatherInfo();
        updateInfo(newinfo);
        } catch {
            setError(true);
        }
    }

    return(
        <div className="search">
            <h3>Search for the weather</h3>
            <form onSubmit={handleSubmit}>
            <TextField id="city" label="City Name" variant="outlined" required onChange={handleChange} value={city}/>
            <Button variant="contained" type="submit">Search</Button>
            </form>
            {error &&  <p style={{ color: 'red' }}>No such place found. Please try again.</p>}

        </div>
    )
}
