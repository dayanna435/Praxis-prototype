<script lang="ts">
	import { onMount } from 'svelte';
	import { favicon, scrollSystem } from '$lib';
	import "../styles/index.css";

	onMount(()=>{
		scrollSystem.init();
	})

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>


{@render children()}
