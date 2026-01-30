function mergeConfidence(existing, newVal) {
  return existing + newVal * (1 - existing);
}

function predictWeather() {
  const weatherToday = document.getElementById("weatherToday").value;
  const rainfallLevel = document.getElementById("rainfallLevel").value;
  const temp = document.getElementById("temperature").value;
  const sky = document.getElementById("skyCondition").value;

  const lowRainConf = (rainfallLevel === "low") ? parseFloat(document.getElementById("rainfallConfidence").value || 0) : 0;
  const highRainConf = (rainfallLevel === "high") ? parseFloat(document.getElementById("rainfallConfidence").value || 0) : 0;
  const coldTempConf = (temp === "cold") ? parseFloat(document.getElementById("temperatureConfidence").value || 0) : 0;
  const warmTempConf = (temp === "warm") ? parseFloat(document.getElementById("temperatureConfidence").value || 0) : 0;
  const clearSkyConf = (sky === "clear") ? parseFloat(document.getElementById("skyConfidence").value || 0) : 0;
  const overcastSkyConf = (sky === "overcast") ? parseFloat(document.getElementById("skyConfidence").value || 0) : 0;

  let rainTodayConf = (weatherToday === "rain") ? 1.0 : 0.0;
  let dryTodayConf = (weatherToday === "dry") ? 1.0 : 0.0;

  let tomorrowRainChance = 0.0;
  let tomorrowDryChance = 0.0;

  if (rainTodayConf > 0) {
    tomorrowRainChance = 0.5;
  }
  if (dryTodayConf > 0) {
    tomorrowDryChance = 0.5;
  }

  if (rainTodayConf > 0 && lowRainConf > 0) {
    tomorrowDryChance = Math.min(rainTodayConf, lowRainConf) * 0.6;
  }

  if (rainTodayConf > 0 && lowRainConf > 0 && coldTempConf > 0) {
    let combined = Math.min(rainTodayConf, lowRainConf, coldTempConf) * 0.7;
    tomorrowDryChance = mergeConfidence(tomorrowDryChance, combined);
  }

  if (dryTodayConf > 0 && warmTempConf > 0) {
    tomorrowRainChance = Math.min(dryTodayConf, warmTempConf) * 0.65;
  }

  if (dryTodayConf > 0 && warmTempConf > 0 && overcastSkyConf > 0) {
    let combined = Math.min(rainTodayConf, lowRainConf, coldTempConf) * 0.55;
    tomorrowRainChance = mergeConfidence(tomorrowRainChance, combined);
  }

  let rainMsg = "";
  if (tomorrowRainChance <= 0.2) rainMsg = "Rain probability for tomorrow is very low";
  else if (tomorrowRainChance <= 0.4) rainMsg = "There might be rain tomorrow, but uncertain";
  else if (tomorrowRainChance <= 0.6) rainMsg = "Moderate chance of rain tomorrow";
  else if (tomorrowRainChance <= 0.8) rainMsg = "Rain is likely tomorrow";
  else rainMsg = "Rain is almost guaranteed tomorrow";

  let dryMsg = "";
  if (tomorrowDryChance <= 0.2) dryMsg = "Low chance of dry weather tomorrow";
  else if (tomorrowDryChance <= 0.4) dryMsg = "Possible dry weather tomorrow, uncertain";
  else if (tomorrowDryChance <= 0.6) dryMsg = "Fair chance it will stay dry";
  else if (tomorrowDryChance <= 0.8) dryMsg = "High likelihood of dry conditions";
  else dryMsg = "Dry weather is very likely tomorrow";

  document.getElementById("resultRain").innerText = `${rainMsg}: ${tomorrowRainChance.toFixed(2)}`;
  document.getElementById("resultDry").innerText = `${dryMsg}: ${tomorrowDryChance.toFixed(2)}`;
}
