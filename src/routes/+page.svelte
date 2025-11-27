<script lang="ts">
	import Button from '$lib/components/ui/button.svelte';
	import Card from '$lib/components/ui/card.svelte';
	import { MapPin, Calendar, Users, TrendingUp } from '@lucide/svelte';
</script>

<svelte:head>
	<title>Parkrun App - Track Your Progress</title>
</svelte:head>

<div class="container mx-auto py-16 px-4">
	<!-- Hero Section -->
	<div class="text-center mb-16">
		<h1
			class="text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent"
		>
			Welcome to Parkrun
		</h1>
		<p class="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
			Track your running progress, view course information, and celebrate your achievements at your
			local Parkrun events
		</p>
		<div class="flex gap-4 justify-center">
			<a href="/courses">
				<Button size="lg">
					<MapPin class="w-5 h-5" />
					Browse Courses
				</Button>
			</a>
			<Button variant="outline" size="lg">
				<Users class="w-5 h-5" />
				My Profile
			</Button>
		</div>
	</div>

	<!-- Features Grid -->
	<div class="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-16">
		<Card class="p-6 text-center">
			<div class="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
				<MapPin class="w-6 h-6 text-primary" />
			</div>
			<h3 class="text-lg font-semibold mb-2">Find Courses</h3>
			<p class="text-sm text-muted-foreground">
				Discover Parkrun courses near you with detailed information and records
			</p>
		</Card>

		<Card class="p-6 text-center">
			<div class="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
				<Calendar class="w-6 h-6 text-primary" />
			</div>
			<h3 class="text-lg font-semibold mb-2">View Events</h3>
			<p class="text-sm text-muted-foreground">
				Check out weekly event results and see who's running
			</p>
		</Card>

		<Card class="p-6 text-center">
			<div class="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
				<TrendingUp class="w-6 h-6 text-primary" />
			</div>
			<h3 class="text-lg font-semibold mb-2">Track Progress</h3>
			<p class="text-sm text-muted-foreground">
				Monitor your personal bests and celebrate milestones
			</p>
		</Card>

		<Card class="p-6 text-center">
			<div class="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
				<Users class="w-6 h-6 text-primary" />
			</div>
			<h3 class="text-lg font-semibold mb-2">Join Community</h3>
			<p class="text-sm text-muted-foreground">
				Connect with runners and volunteers in your local community
			</p>
		</Card>
	</div>

	<!-- Call to Action -->
	<Card class="p-12 text-center bg-gradient-to-br from-primary/5 to-primary/10">
		<h2 class="text-3xl font-bold mb-4">Ready to start running?</h2>
		<p class="text-muted-foreground mb-6 max-w-xl mx-auto">
			Join thousands of runners at your local Parkrun event. It's free, fun, and for everyone!
		</p>
		<a href="/courses">
			<Button size="lg">Find Your Local Course</Button>
		</a>
	</Card>
</div>
