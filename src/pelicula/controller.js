import { ObjectId } from 'mongodb'
import client from '../common/db.js'
import { Pelicula} from './película.js'

const peliculaCollection = client.db('leasing').collection('peliculas')

async function handleInsertPeliculaRequest(req,res) {
    let data = req.body
    let nombrepelicula = Pelicula.nombre
    
    await peliculaCollection.findOne({ "Pelicula.nombre": nombrepelicula })
    .then(async (v) => {
        if(v !== null) return res.status(302).send(v)

        let película = Pelicula
        película.nombre = data.nombre
        película.géneros = data.géneros
        película.anioEstreno = data.anioEstreno
        await peliculaCollection.insertOne(película
        )
        .then((d) => {
            if(d === null) return res.status(400).send(d)
            return res.status(201).send(d)
        })
        .catch((e) => {
            console.log(e)
            return res.status(500).send({ aqui: true, code: e })
        })
    })
    .catch((e) => {
        return res.status(500).send({ code: e })
    })    
}
async function handleGetPeliculasRequest(req, res){
    await peliculaCollection.find({}).toArray()
    .then((data) => {
        return res.status(200).send(data)
    })
    .catch((e) => {
        return res.status(500).send({ code: e.code })
    })
}
async function handleGetPeliculaByIdRequest(req, res){
    let id = req.params.id

    try {
        let oid = ObjectId.createFromHexString(id)
        await peliculaCollection.findOne({ _id: oid })
        .then((data) => {
            if(data === null) return res.status(404).send(data)
            return res.status(200).send(data)
        })
        .catch((e) =>{ return res.status(500).send({ code: e.code }) })
    } catch (e) {
        return res.send(500).send('Id mal formado')
    }
    await peliculaCollection.findOne({ _id: id })
}
async function handleUpdatePeliculaByIdRequest(req, res){
    let id = req.params.id
    try {
        let oid = ObjectId.createFromHexString(id)
        let data = req.body
        let query = { $set: data }       
        await peliculaCollection.updateOne({ _id: oid }, query)
        .then((v) => {
            if (v === null) return res.status(404).send(v)
            return res.status(200).send(v)
        })
        .catch((e) => { return res.status(500).send({ code: e.code }) })
    } catch (e) {
        return res.status(500).send('Id mal formado')
    }
}
async function handleDeletePeliculaByIdRequest(req, res){
    let id = req.params.id
    try {
        let oid = ObjectId.createFromHexString(id)  
        await peliculaCollection.deleteOne({ _id: oid })
        .then((v) => {
            if (v === null) return res.status(404).send(v)
            return res.status(200).send(v)
        })
        .catch((e) => { return res.status(500).send({ code: e.code }) })
    } catch (e) {
        return res.status(500).send('Id mal formado')
    }
}
export default {
    handleInsertPeliculaRequest,
    handleGetPeliculasRequest,
    handleGetPeliculaByIdRequest,
    handleUpdatePeliculaByIdRequest,
    handleDeletePeliculaByIdRequest
}