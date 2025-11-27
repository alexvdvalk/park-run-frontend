<script lang="ts">
	import type { Snippet } from 'svelte';
	
	let { 
		class: className = '', 
		children,
		...props 
	}: { 
		class?: string; 
		children?: Snippet;
		[key: string]: any;
	} = $props();
</script>

<div class="rounded-lg border bg-card text-card-foreground shadow-sm {className}" {...props}>
	{@render children?.()}
</div>

