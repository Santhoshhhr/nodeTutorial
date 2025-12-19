const mongoose = require('mongoose');

const Mongo_url = "mongodb://127.0.0.1:27017/nodejs_web_server";

mongoose.connect(Mongo_url)
    .then(async () => {
        console.log("Connected to MongoDB");

        // Define a basic schema to read the users collection
        // We don't need the full schema, just enough to see if docs exist
        const userSchema = new mongoose.Schema({}, { strict: false });
        const User = mongoose.model('User', userSchema);

        const users = await User.find({});
        console.log(`Found ${users.length} users:`);
        console.log(JSON.stringify(users, null, 2));

        process.exit(0);
    })
    .catch((err) => {
        console.error("Error:", err);
        process.exit(1);
    });
