<script lang="ts">
	import { favicon } from '$lib';
	import "../styles/index.css";
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>


{@render children()}
