import { MongoClient, ServerApiVersion } from 'mongodb'

const uri = "mongodb+srv://ev3_express:Test123@cluster-express.5te76nh.mongodb.net/?retryWrites=true&w=majority";

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true
    }
})

export default client