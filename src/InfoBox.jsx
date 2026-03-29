import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

export default function InfoBox({ info }) {
  const RAIN_URL =
    "https://images.unsplash.com/photo-1620385019253-b051a26048ce?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmFpbnxlbnwwfHwwfHx8MA%3D%3D";
  const HOT_URL =
    "https://images.unsplash.com/photo-1504370805625-d32c54b16100?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const CLEAR_SKY_URL =
    "https://images.unsplash.com/photo-1601297183305-6df142704ea2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2xlYXIlMjBza3l8ZW58MHx8MHx8fDA%3D";
  const FOG_URL =
    "https://images.unsplash.com/photo-1616951849649-74dd2dd7e662?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNvbGQlMjB3ZWF0aGVyfGVufDB8fDB8fHww";
  const ICE_URL =
    "https://images.unsplash.com/photo-1641672222794-536ad524a929?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNvbGQlMjB3ZWF0aGVyfGVufDB8fDB8fHww";
  const OVERCAST_CLOUD_URL =
    "https://images.unsplash.com/photo-1499956827185-0d63ee78a910?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const COLD_URL =
    "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=1000&auto=format&fit=crop&q=60";
  const DEFAULT_URL =
    "https://images.unsplash.com/photo-1601134467661-3d775b999c8b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
  let imageURL;

  if (info.weather.includes("rain")) {
    imageURL = RAIN_URL;
  } else if (info.weather.includes("fog") || info.weather.includes("mist")) {
    imageURL = FOG_URL;
  } else if (
    info.temp < 5 ||
    info.weather.includes("snow") ||
    info.weather.includes("ice")
  ) {
    imageURL = ICE_URL;
  } else if (info.temp == 25 || info.weather.includes("clear sky")) {
    imageURL = CLEAR_SKY_URL;
  } else if (info.temp > 25) {
    imageURL = HOT_URL;
  } else if (info.weather.includes("overcast cloud")) {
    imageURL = OVERCAST_CLOUD_URL;
  }else if (info.temp > 5 && info.temp <= 24) {
    imageURL = COLD_URL;
  } else {
    imageURL = DEFAULT_URL;
  }

  return (
    <div className="InfoBox">
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia sx={{ height: 140 }} image={imageURL} title="green iguana" />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {info.city}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "text.secondary" }}
            component={"span"}
          >
            <div>Temperature = {info.temp}&deg;C</div>
            <div>Maximum Temperature = {info.tempMax}&deg;C</div>
            <div>Minimum Temperature = {info.tempMin}&deg;C</div>
            <div>Humidity = {info.humidity}%</div>
            <div>Wind = {info.wind} km/h</div>
            <p>
              The weather is described as {info.weather} and feels like{" "}
              {info.feelsLike}&deg;C
            </p>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
