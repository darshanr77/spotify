import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { clerkClient, requireAuth } from '@clerk/clerk-sdk-node';
import { User } from './models/user.model.js';

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// 🧠 Sync user data when signed in
app.post('/api/sync-user', requireAuth, async (req, res) => {
  try {
    const { userId } = req.auth; // Clerk authenticated user ID
    const clerkUser = await clerkClient.users.getUser(userId);

    let user = await User.findOne({ clerkId: userId });

    if (!user) {
      user = await User.create({
        clerkId: userId,
        email: clerkUser.emailAddresses[0].emailAddress,
        name: clerkUser.firstName + ' ' + clerkUser.lastName,
        imageUrl: clerkUser.imageUrl,
      });
      console.log('🆕 User added to MongoDB:', user.email);
    }

    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error syncing user' });
  }
});

app.get('/', (req, res) => res.send('Server running ✅'));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
