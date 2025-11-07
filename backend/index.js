import express from 'express';
import { AccessToken } from 'livekit-server-sdk';
import cors from 'cors';

const app = express();
app.use(cors()); // For development
app.use(express.json());

// These come from your LiveKit Cloud project (or use 'devkey' and 'secret' for --dev mode)
const LIVEKIT_API_KEY = 'devkey';
const LIVEKIT_API_SECRET = 'secret';

app.post('/get-token', async (req, res) => {
  const { roomName, participantName } = req.body;

  if (!roomName || !participantName) {
    return res.status(400).send('roomName and participantName are required');
  }

  const at = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, {
    identity: participantName,
  });

  // Define the permissions for the user
  at.addGrant({
    room: roomName,
    roomJoin: true,
    canPublish: true,
    canSubscribe: true,
  });

  const token = await at.toJwt();
  res.json({ token });
});

app.listen(3001, () => console.log('Token server running on port 3001'));
