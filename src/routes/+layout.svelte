<script lang="ts">
	import '../routes/layout.css';
	import { Home, MapPin, Users, Heart } from '@lucide/svelte';
	import Button from '$lib/components/ui/button.svelte';

	let { children } = $props();
</script>

<div class="min-h-screen bg-background">
	<!-- Navigation Header -->
	<header
		class="border-b sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50"
	>
		<nav class="container mx-auto px-4 py-4">
			<div class="flex items-center justify-between">
				<a
					href="/"
					class="flex items-center gap-2 text-xl font-bold hover:text-primary transition-colors"
				>
					<div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
						<span class="text-primary-foreground font-bold">P</span>
					</div>
					Parkrun
				</a>

				<div class="flex items-center gap-2">
					<a href="/">
						<Button variant="ghost" size="sm">
							<Home class="w-4 h-4" />
							Home
						</Button>
					</a>
					<a href="/courses">
						<Button variant="ghost" size="sm">
							<MapPin class="w-4 h-4" />
							Courses
						</Button>
					</a>
					<Button variant="ghost" size="sm">
						<Users class="w-4 h-4" />
						Runners
					</Button>
					<Button variant="ghost" size="sm">
						<Heart class="w-4 h-4" />
						Volunteers
					</Button>
				</div>
			</div>
		</nav>
	</header>

	<!-- Main Content -->
	<main>
		{@render children()}
	</main>

	<!-- Footer -->
	<footer class="border-t mt-16 py-8 bg-muted/30">
		<div class="container mx-auto px-4 text-center text-sm text-muted-foreground">
			<p>Built with SvelteKit & Directus • Parkrun App © 2025</p>
		</div>
	</footer>
</div>
