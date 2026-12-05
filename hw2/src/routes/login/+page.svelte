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

    let log_email = $state("")
    let log_password = $state("")
    let remember_me = $state(false)
    const id = $props.id();
    async function sign_in() {
      const res = await authClient.signIn.email({email:log_email, password:log_password, rememberMe: remember_me} )
      console.log(res)
      if (res.data) {
        goto(resolve("/todos"))
      } else {
        toast.error(res.error.message ?? "Login Failed", { position: "top-center" })
      }
    }
</script>

<h1> testing log in</h1>

<form> 
  <label for="log_email-{id}">email</label>
	<input bind:value={log_email} id="log_email-{id}" placeholder="email" required />

  <label for="log_password-{id}">password</label>
  <input bind:value={log_password} id="log_password-{id}" type="password" placeholder="password" required />

  <button type="submit" onclick={sign_in}>log in</button>
</form>

<h1> not signed in? </h1>
<button onclick={()=>{goto(resolve("/signup"))}}> sign up </button>