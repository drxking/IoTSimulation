const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const player = require('play-sound')(); // For alert sound

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

// In-memory storage
let sensorData = [];

// Simple authentication middleware
function authenticate(req, res, next) {
  const token = req.headers['x-api-key'];
  if(token === 'SECURE_KEY_123') next();
  else res.status(401).send({error: 'Unauthorized'});
}

// Receive sensor data
app.post('/sensor-data', authenticate, (req, res) => {
  const ticket = req.body;
  if(!ticket.sensor_id || !ticket.value || !ticket.type) {
    return res.status(400).send({error: 'Invalid ticket'});
  }

  sensorData.push(ticket);
  console.log(`Received: ${JSON.stringify(ticket)}`);

  // Check alerts
  let alertTriggered = false;

  if(ticket.type === 'temperature' && ticket.value > 40){
    console.log("ALERT! High Temperature!");
    alertTriggered = true;
  }

  if(ticket.type === 'fire' && ticket.value > 800){
    console.log("ALERT! Fire detected!");
    alertTriggered = true;
  }

  if(alertTriggered){
    player.play('alert.wav', err => { if(err) console.error(err); });
  }

  res.send({status: 'received', ticket});
});

// Endpoint to view stored data
app.get('/sensor-data', authenticate, (req, res) => {
  res.send(sensorData);
});

app.listen(PORT, () => console.log(`Secure IoT Server running on port ${PORT}`));