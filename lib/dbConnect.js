const mongoose = require('mongoose');
const MONGODB_URI = process.env.MONGODB_URI;
mongoose.connect(MONGODB_URI, {
    dbName: 'samarthgupta7909_db_user',
    bufferCommands: false,
}).then(() => console.log('mongodb connected')).catch(err => console.error('mongodb connection error:', err));