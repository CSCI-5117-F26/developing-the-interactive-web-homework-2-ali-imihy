<script lang="ts">
  import { goto } from "$app/navigation";
  import { resolve } from "$app/paths";
  import { authClient } from "#lib/auth.client.ts";
  import { toast } from "svelte-sonner";

  const session = authClient.useSession()

  if ($session.data) {
		// not for logged in people!
		goto(resolve("/todos"))
  }

  let name = $state("")
	let email = $state("")
  let pass1 = $state("")
  let pass2 = $state("")

  async function signup() {
		if (pass1 == pass2) {
			const {data, error} = await authClient.signUp.email({name, email, password:pass1})
			if (data) {
        console.log(data)
				goto(resolve("/todos"))
			} else {
				toast.error(error.message ?? "Account Creation Failed", { position: "top-center" })
			}
		} else {
			toast.error("passwords do not match", { position: "top-center" })
		}
	}
</script>

<h1> sign up</h1>

<form> 
  <label for="name">Full Name</label>
	<input bind:value={name} id="name" type="text" placeholder="John Doe" required />

  <label for="email">Email</label>
  <input bind:value={email} id="email" type="email" placeholder="m@example.com" required />

  <label for="password">Password</label>
  <input bind:value={pass1} id="password" type="password" required />

  <label for="confirm-password">Confirm Password</label>
  <input bind:value={pass2} id="confirm-password" type="password" required />

  <button type="submit" onclick={signup}>Create Account</button>
</form>


<h1> already have an account? </h1>

<button onclick={()=>{goto(resolve("/login"))}}>Log In</button>