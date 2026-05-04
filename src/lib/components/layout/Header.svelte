<script lang="ts">
    import {favicon} from '$lib';
</script>

<header class="site-header">
</header>
	<div class="site-audio">
	</div>
	<div class="site-logo">
		<a href="/" rel="external" id="logo-anchor">
			<img src={favicon} alt="Site Logo" />
		</a>
	</div>
	<div class="nav-toggle">
	</div>
<style>
    .site-header{
        position: fixed;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
		top: 0;
		left: 0;
		right: 0;
		width: 100%;
		height: 3rem;
		padding: var(--space-xs);
		color: var(--tone-t05);
		mix-blend-mode: difference;
		z-index: 5000;
    }

    #logo-anchor{
		background: none;
		border: none;
		transition: all 0.3s ease-in-out;
	}

    .site-logo img {
		aspect-ratio: 1/1;
		width: 1.25rem;
		height: 1.25rem;
	}

    #logo-anchor:active {transform: scale(1.1); }

    @media (hover: hover) and (pointer: fine) {
		#logo-anchor:hover {transform: scale(1.1); }
	}
</style>