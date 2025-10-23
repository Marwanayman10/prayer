import Prayar from "./components/Prayar";
import { useEffect, useState } from "react";

function App() {
  const [prayerTimes, setPrayerTimes] = useState([])
  const [dateTime, setDateTime] = useState("")
  const [city, setCity] = useState("Alexandria")

  const cities = [
    { name: "الاسكندرية", value: "Alexandria" },
    { name: "القاهرة", value: "Cairo" },
    { name: "الشرقية", value: "Sharqiah" },
    { name: "الاسمايلية", value: "Ismailia" },
    { name: "السويس", value: "Suez" },
    { name: "اسوان", value: "Aswan" },
    { name: "الجيزة", value: "Giza" },
  ]

  console.log(city);
  

 useEffect(() => {
    const fetchPrayerTimes = async () => {
      try {
      const response = await fetch(`https://api.aladhan.com/v1/timingsByCity/23-10-2025?city=Eg&country=${city}`)
        const data_prayer = await response.json()

        setPrayerTimes(data_prayer.data.timings)
        setDateTime(data_prayer.data.date.gregorian.date)

        console.log(data_prayer.data.date.gregorian.date);
      } catch (error) {
        console.error(error)
      }
    }

    fetchPrayerTimes()
  }, [city])

  const formatTimes = (time) =>{
    if(!time){
      return "00:00"
    }

    let [hours , minutes] = time.split(":").map(Number)
    const perd = hours >= 12 ? "PM" : "AM"
    hours = hours % 12 || 12;

    return`${hours}:${minutes <10 ? "0" + minutes : minutes} ${perd}`
  }



  return (
    <section>
      <div className="container">
        <div className="top-sec">
          <div className="city">
            <h3>المدينة</h3>
            <select name="" id="" onChange={(e) => setCity(e.target.value)}>
              {cities.map((city_obj) => (
                <option key={city_obj.value} value={city_obj.value}>
                  {city_obj.name}
                </option>
              ))}
            </select>
          </div>
          <div className="date">
            <h3>التاريخ</h3>
            <h4>{dateTime}</h4>
          </div>
        </div>
        <Prayar name="الفجر" time={formatTimes(prayerTimes.Fajr)} />
        <Prayar name="الظهر" time={formatTimes(prayerTimes.Dhuhr)} />
        <Prayar name="العصر" time={formatTimes(prayerTimes.Asr)} />
        <Prayar name="المغرب" time={formatTimes(prayerTimes.Maghrib)} />
        <Prayar name="العشاء" time={formatTimes(prayerTimes.Isha)} />
      </div>
    </section>
  );
}

export default App;
