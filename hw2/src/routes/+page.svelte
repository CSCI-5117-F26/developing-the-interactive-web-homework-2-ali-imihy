<script>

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

  let log_email = $state("")
  let log_password = $state("")
  let remember_me = $state(false)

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
<h1>Ali's Todo Page</h1>

<button onclick={()=>{goto(resolve("/login"))}}>log in</button>


