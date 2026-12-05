import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { auth } from "#lib/auth.server.ts";
import {db, EJSON} from '#lib/mongo.server.ts'

export const PATCH: RequestHandler = async ({ request, params }) => {
  const new_task = await request.json();
  console.log(new_task)
  console.log(new_task.name)
  const session = await auth.api.getSession({
    headers: request.headers
  });
  const userId = session?.user.id
  console.log(userId)
  const result = await db.collection("tasks").insertOne(
    {
      user_id: userId,
      name: new_task.name,
      descriptions: new_task.description,
      due_date: new_task.time,
    }
  )
  return new Response(EJSON.serialize(result));
}