import { ObjectId } from 'mongodb'
import client from '../common/db.js'
import { Actor, Actor } from './actor.js'

const actorCollection = client.db('leasing').collection('actores')
const peliculaCollection = client.db("leasing").collection("peliculas");

async function handleInsertActorRequest(req,res) {
    let data = req.body
    let nombreactor = Actor.nombre

    const pelicula = await peliculaCollection.findOne({
    nombre: data.peliculaNombre,
    });

    if (!pelicula) {
      return res
        .status(404)
        .send({ error: "La película no existe en la base de datos" });
    }

    await actorCollection.findOne({ "Actor.nombre": nombreactor })
    .then(async (v) => {
        if(v !== null) return res.status(302).send(v)
        let actor = Actor
        actor.idPelicula = data.idPelicula
        actor.nombre = data.nombre
        actor.edad = data.edad
        actor.estaRetirado = data.estaRetirado
        actor.premios = data.premios
        await actorCollection.insertOne(actor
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
async function handleGetActoresRequest(req, res){
    await actorCollection.find({}).toArray()
    .then((data) => {
        return res.status(200).send(data)
    })
    .catch((e) => {
        return res.status(500).send({ code: e.code })
    })
}
async function handleGetActorByIdRequest(req, res){
    let id = req.params.id
    try {
        let oid = ObjectId.createFromHexString(id)
        await actorCollection.findOne({ _id: oid })
        .then((data) => {
            if(data === null) return res.status(404).send(data)
            return res.status(200).send(data)
        })
        .catch((e) =>{ return res.status(500).send({ code: e.code }) })
    } catch (e) {
        return res.send(500).send('Id mal formado')
    }
    await actorCollection.findOne({ _id: id })
}
async function handleGetActoresByPeliculaIdRequest(req, res){
    let id = req.params.id
    try {
        let oid = ObjectId.createFromHexString(id)
        await peliculaCollection.findOne({ _id: oid })
        .then((data) => {
            if(data === null) return res.status(404).send(data)
                const actores = actorCollection.find({idPelicula: oid}.toArray())
                if (!actores || actores.length === 0) {
                return res
                    .status(404)
                    .send({ mensaje: "No se encontraron actores para esta película" })
                }
                    return res.status(200).send({
                    pelicula: pelicula.nombre,
                    actores: actores,
            }   )
        })
        .catch((e) =>{ return res.status(500).send({ code: e.code }) })
    } catch (e) {
        return res.send(500).send('Id mal formado')
    }
    await peliculaCollection.findOne({ _id: id })
}
export default {
    handleInsertActorRequest,
    handleGetActoresRequest,
    handleGetActorByIdRequest,
    handleGetActoresByPeliculaIdRequest,
}