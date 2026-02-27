const mongoose = require("mongoose");
const defaultUri = "mongodb://localhost:27017/jimmmydev";
const mongoAtlasUri = process.env.MONGO_URI || defaultUri;

async function mongooseConnection() {
    try {
        console.log("Trying Mongo connection with URI:", mongoAtlasUri);
        await mongoose.connect(mongoAtlasUri, {
            autoIndex: true,
            connectTimeoutMS: 30000,
            serverSelectionTimeoutMS: 30000,
            maxPoolSize: 200
        });

        console.log("Mongoose is connected");

        const dbConnection = mongoose.connection;

        dbConnection.on("error", (err) => console.log(`Connection error: ${err}`));
        dbConnection.once("open", () => console.log("Connected to DB!"));
    } catch (e) {
        console.error("Could not connect to MongoDB:", e);
    }
}

module.exports = mongooseConnection;
