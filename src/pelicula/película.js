import { ObjectId, BSONType } from 'mongodb'

export const Pelicula = {
    _id: ObjectId,
    nombre: BSONType.string,
    géneros: BSONType.array,
    anioEstreno: BSONType.int
}