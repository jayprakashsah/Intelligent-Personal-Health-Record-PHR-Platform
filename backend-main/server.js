const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 1. MUST BE FIRST: Open CORS to completely allow all origins during development
app.use(cors());

// 2. MUST BE SECOND: Parse incoming JSON data
app.use(express.json());

// 3. Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected successfully!'))
  .catch((err) => console.log('❌ MongoDB connection error:', err));

// 4. Route Connections
// Auth Routes for Login/Register
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// --- NEW: Medicine Reminder System ---
const reminderRoutes = require('./routes/reminderRoutes');
app.use('/api/reminders', reminderRoutes);

// Existing Report Routes
const reportRoutes = require('./routes/reportRoutes');
app.use('/api/reports', reportRoutes);

// --- NEW: The Geospatial Hospital Engine ---
const hospitalRoutes = require('./routes/hospitalRoutes');
app.use('/api/hospitals', hospitalRoutes);

// --- NEW: The Emergency SOS Dispatcher ---
const sosRoutes = require('./routes/sosRoutes');
app.use('/api/sos', sosRoutes);

// --- NEW: Community System ---
const communityRoutes = require('./routes/communityRoutes');
app.use('/api/community', communityRoutes);

// --- SOCKET.IO IMPLEMENTATION ---
const http = require('http');
const { Server } = require('socket.io');
const Message = require('./models/Message');

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Allow all origins for development
    methods: ["GET", "POST"]
  }
});

io.on('connection', (socket) => {
  console.log(`🔌 User connected to Socket.IO: ${socket.id}`);

  // User joins a specific community channel
  socket.on('join_channel', async (channelName) => {
    socket.join(channelName);
    console.log(`👤 User joined channel: ${channelName}`);

    try {
      // Fetch the last 50 messages for this channel
      const history = await Message.find({ channel: channelName })
        .sort({ createdAt: 1 })
        .limit(50);

      // Send history ONLY to the user who just joined
      socket.emit('receive_history', history);
    } catch (err) {
      console.error('Error fetching chat history:', err);
    }
  });

  // User sends a message to a channel
  socket.on('send_message', async (data) => {
    try {
      // Save message to MongoDB
      const newMessage = new Message({
        channel: data.channel,
        userId: data.userId,
        name: data.name,
        email: data.email,
        profilePhoto: data.profilePhoto,
        text: data.text,
        proofImage: data.proofImage
      });
      await newMessage.save();

      // Broadcast the saved message to everyone in that channel
      io.to(data.channel).emit('receive_message', newMessage);
    } catch (err) {
      console.error('Error saving message:', err);
    }
  });

  socket.on('disconnect', () => {
    console.log(`🔌 User disconnected: ${socket.id}`);
  });
});

// Start the server (Fallback set to 5001 to avoid Mac AirPlay conflicts)
const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});