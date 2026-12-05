import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'
import { auth } from "#lib/auth.server.ts";
import { redirect } from "@sveltejs/kit";

export const load: PageServerLoad = async ({ request }) => {
  const session = await auth.api.getSession({
    headers: request.headers
  });
  if (!session) {
    redirect(302, "/");
  }
  const user_Id = session?.user.id
	const tasks = await db.collection("tasks").find({ user_id: user_Id}) //all decks
  return {tasks:EJSON.serialize(await tasks.toArray())}
};