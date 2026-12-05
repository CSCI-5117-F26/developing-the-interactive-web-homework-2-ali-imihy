import { MONGODB_URI } from '$app/env/private';
import { BSON, MongoClient } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";
//https://www.mongodb.com/docs/drivers/node/current/data-formats/extended-json/

export const EJSON = BSON.EJSON;

export const mongo_client = new MongoClient(MONGODB_URI);
console.log("1")
console.log(mongo_client)
attachDatabasePool(mongo_client);

export const db = mongo_client.db('homework2')