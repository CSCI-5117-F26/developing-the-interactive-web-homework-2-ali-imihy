<script lang="ts">
  import { authClient } from "#lib/auth.client.ts";
  import { goto } from "$app/navigation";
	import { resolve } from "$app/paths";

  const {data} = $props()
  const {tasks} = data;
  const session = authClient.useSession();



  let name = $state("")
  let due_date = $state("")
  let description = $state("")

  const email = $derived($session.data?.user?.email)



  async function add_task() {
      const result = await fetch(`/todos`, {
      method: "PATCH",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({name, due_date, description})
      })
      if (result.ok) {
        
      } else {
        alert("crud")
        console.log(result)
      }
  }
</script>

<h1> logged in as {email}</h1>

<p>welcome to todos</p>



{#if tasks.length == 0}
    <div>ohno it's empty</div>
{:else}
<ul>
    {#each tasks as task }
    <li><a href="/todo/{task._id['$oid']}">{task.name}</a></li>  
    {/each}
</ul>

{/if}

<h1> create a todo item </h1>

<input placeholder="title" bind:value={name}>
<input placeholder="due date" bind:value={due_date}>
<input placeholder="description" bind:value={description}>

<button onclick={add_task}>add</button>