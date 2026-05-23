const axios = require('axios');

function sendTicket(sensor_id, type, value) {
  const ticket = {
    sensor_id,
    type,
    value,
    timestamp: new Date().toISOString()
  };

  axios.post('http://localhost:3000/sensor-data', ticket, {
    headers: { 'x-api-key': 'SECURE_KEY_123' }
  })
  .then(res => console.log('Ticket sent:', ticket))
  .catch(err => console.error(err.message));
}

// Simulate sensors every 2 seconds
setInterval(() => {
  // Temperature sensor
  const tempValue = Math.random() * 60;  // 0–60°C
  sendTicket('TMP36_1', 'temperature', tempValue);

  // Fire sensor (potentiometer)
  const fireValue = Math.random() * 1023; // 0–1023 scale
  sendTicket('FIRE_1', 'fire', fireValue);

}, 2000);