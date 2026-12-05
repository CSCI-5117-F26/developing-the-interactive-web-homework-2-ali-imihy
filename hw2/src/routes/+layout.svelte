<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
  import { authClient } from '#lib/auth.client.ts';
	import { goto } from '$app/navigation';
  import { resolve } from "$app/paths";
  const session = authClient.useSession();

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>


<nav>
	<a href="/">home</a> | 
	{#if !$session.data}
		<a href="/login">/login</a> | 
	{:else}
		<a onclick={()=>{authClient.signOut(); goto(resolve("/"))}}>/logout</a> | 
	{/if}
</nav>

{@render children()}
