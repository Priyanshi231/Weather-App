import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import './InfoBox.css';

export default function InfoBox({info}) {

    // const URL = "https://images.unsplash.com/photo-1626019866260-d9e0bb648634?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const Sun_URL = "https://images.unsplash.com/photo-1604228741406-3faa38f4907a?q=80&w=2082&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";   
    const Rain_URL = "https://images.unsplash.com/photo-1558409057-bbe679023136?q=80&w=1937&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const Cold_URL = "https://images.unsplash.com/photo-1453306458620-5bbef13a5bca?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    return(
        <div className="infoBox">
            <h3>Weather Information</h3>
            <div className="infoCard">
            <Card sx={{ maxWidth: 340 }}>
            <CardActionArea>
                <CardMedia
                component="img"
                height="140"
                image={
                    info.humidity > 70 
                    ? Rain_URL 
                    : info.temp < 20 
                    ? Cold_URL 
                    : Sun_URL
                }

                alt="Cloudy"
                />
                <CardContent>
                <Typography gutterBottom variant="h5" component="div" >
                   {info.city }
                   { 
                    info.humidity > 70 
                    ? <ThunderstormIcon />
                    : info.temp < 20 
                    ? <AcUnitIcon />
                    : <WbSunnyIcon />
                }
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    <p>Temperature: {info.temp}&deg;C</p>
                    <p>Minimum Temperature: {info.temp_min}&deg;C</p>
                    <p>Maximum Temperature: {info.temp_max}&deg;C</p>
                    <p>Humidity: {info.humidity}%</p>
                    <p>The weather can be described as <i>{info.weather}</i> and feels like {info.feels_like}&deg;C</p>
                </Typography>
                </CardContent>
            </CardActionArea>
            </Card>
            </div>
        </div>
    )
}