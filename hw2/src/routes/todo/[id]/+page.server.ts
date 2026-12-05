import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'

export const load: PageServerLoad = async ({ params }) => {
    try {
        const { id } = params
        console.log(params)
        console.log(id)
        const bson_id = EJSON.deserialize({$oid:id})
        const task = await db.collection("tasks").findOne({_id:bson_id}) //all decks
        if (task) {
            return {task:EJSON.serialize(task)}
        } else {
            error(404, 'hi');
        }
    } catch {
        error(404, 'hello');
    }
};