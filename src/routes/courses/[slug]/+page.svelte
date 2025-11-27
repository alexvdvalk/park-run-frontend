<script lang="ts">
	import { page } from '$app/stores';
	import { getCourseBySlug } from '../../../remotes/courses.remote';
	import Card from '$lib/components/ui/card.svelte';
	import Badge from '$lib/components/ui/badge.svelte';
	import Button from '$lib/components/ui/button.svelte';
	import {
		MapPin,
		Calendar,
		Users,
		TrendingUp,
		Globe,
		Facebook,
		ArrowLeft,
		Trophy
	} from '@lucide/svelte';

	const { params } = $props();
	const slug = $derived(params.slug!);
	const course = $derived(await getCourseBySlug(slug));

	// Sort events by date descending (most recent first)
	const sortedEvents = $derived(
		course.events?.slice().sort((a: any, b: any) => {
			const dateA = new Date(a.event_date || 0);
			const dateB = new Date(b.event_date || 0);
			return dateB.getTime() - dateA.getTime();
		}) || []
	);

	// Split into past and upcoming
	const now = new Date();
	const upcomingEvents = $derived(
		sortedEvents.filter((e: any) => new Date(e.event_date || 0) >= now)
	);
	const pastEvents = $derived(sortedEvents.filter((e: any) => new Date(e.event_date || 0) < now));
</script>

<svelte:head>
	<title>{course.name} - Parkrun</title>
</svelte:head>

<div class="container mx-auto py-8 px-4">
	<!-- Breadcrumb -->
	<div class="mb-6">
		<!-- onclick={() => window.history.back()} -->
		<Button variant="ghost" size="sm" href="/courses">
			<ArrowLeft class="w-4 h-4" />
			Back to courses
		</Button>
	</div>

	<!-- Course Header -->
	<div class="mb-8">
		<div class="flex items-start justify-between mb-4">
			<div>
				<h1 class="text-4xl font-bold mb-2">{course.name}</h1>
				{#if course.status}
					<Badge variant={course.status === 'active' ? 'default' : 'outline'}>
						{course.status}
					</Badge>
				{/if}
			</div>
		</div>

		{#if course.description}
			<div class="prose max-w-none text-muted-foreground mb-6">
				{@html course.description}
			</div>
		{/if}

		<!-- Course Info Grid -->
		<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
			{#if course.location}
				<Card class="p-4">
					<div class="flex items-center gap-3">
						<div class="p-2 bg-primary/10 rounded-lg">
							<MapPin class="w-5 h-5 text-primary" />
						</div>
						<div>
							<p class="text-sm text-muted-foreground">Location</p>
							<p class="font-semibold">{course.location}</p>
						</div>
					</div>
				</Card>
			{/if}

			{#if course.terrain}
				<Card class="p-4">
					<div class="flex items-center gap-3">
						<div class="p-2 bg-primary/10 rounded-lg">
							<TrendingUp class="w-5 h-5 text-primary" />
						</div>
						<div>
							<p class="text-sm text-muted-foreground">Terrain</p>
							<p class="font-semibold capitalize">{course.terrain}</p>
						</div>
					</div>
				</Card>
			{/if}

			{#if course.average_finishers}
				<Card class="p-4">
					<div class="flex items-center gap-3">
						<div class="p-2 bg-primary/10 rounded-lg">
							<Users class="w-5 h-5 text-primary" />
						</div>
						<div>
							<p class="text-sm text-muted-foreground">Avg. Finishers</p>
							<p class="font-semibold">~{course.average_finishers}</p>
						</div>
					</div>
				</Card>
			{/if}

			{#if course.first_event_date}
				<Card class="p-4">
					<div class="flex items-center gap-3">
						<div class="p-2 bg-primary/10 rounded-lg">
							<Calendar class="w-5 h-5 text-primary" />
						</div>
						<div>
							<p class="text-sm text-muted-foreground">First Event</p>
							<p class="font-semibold">
								{new Date(course.first_event_date).toLocaleDateString()}
							</p>
						</div>
					</div>
				</Card>
			{/if}
		</div>

		<!-- Course Records -->
		{#if course.course_record_male || course.course_record_female}
			<Card class="p-6 mb-6 bg-gradient-to-br from-primary/5 to-primary/10">
				<div class="flex items-center gap-2 mb-4">
					<Trophy class="w-5 h-5 text-primary" />
					<h2 class="text-xl font-bold">Course Records</h2>
				</div>
				<div class="grid grid-cols-2 gap-6">
					{#if course.course_record_male}
						<div>
							<p class="text-sm text-muted-foreground mb-1">Male</p>
							<p class="text-3xl font-bold font-mono text-primary">{course.course_record_male}</p>
						</div>
					{/if}
					{#if course.course_record_female}
						<div>
							<p class="text-sm text-muted-foreground mb-1">Female</p>
							<p class="text-3xl font-bold font-mono text-primary">
								{course.course_record_female}
							</p>
						</div>
					{/if}
				</div>
			</Card>
		{/if}

		<!-- Links -->
		{#if course.website_url || course.facebook_url}
			<div class="flex gap-3">
				{#if course.website_url}
					<Button variant="outline" onclick={() => window.open(course.website_url || '', '_blank')}>
						<Globe class="w-4 h-4" />
						Official Website
					</Button>
				{/if}
				{#if course.facebook_url}
					<Button
						variant="outline"
						onclick={() => window.open(course.facebook_url || '', '_blank')}
					>
						<Facebook class="w-4 h-4" />
						Facebook
					</Button>
				{/if}
			</div>
		{/if}
	</div>

	<!-- Events Section -->
	<div class="space-y-8">
		<!-- Upcoming Events -->
		{#if upcomingEvents.length > 0}
			<div>
				<h2 class="text-2xl font-bold mb-4">Upcoming Events</h2>
				<div class="grid gap-4">
					{#each upcomingEvents as event (event)}
						{@const ev = event as any}
						<a href="/courses/{course.slug}/events/{ev.event_number}" class="block group">
							<Card class="p-6 transition-all hover:shadow-lg hover:border-primary/50">
								<div class="flex items-center justify-between">
									<div>
										<h3
											class="text-xl font-semibold group-hover:text-primary transition-colors mb-2"
										>
											Event #{ev.event_number}
										</h3>
										<div class="flex items-center gap-4 text-sm text-muted-foreground">
											<div class="flex items-center gap-2">
												<Calendar class="w-4 h-4" />
												{new Date(ev.event_date || '').toLocaleDateString('en-US', {
													weekday: 'long',
													year: 'numeric',
													month: 'long',
													day: 'numeric'
												})}
											</div>
											{#if ev.start_time}
												<span>@ {ev.start_time}</span>
											{/if}
										</div>
									</div>
									<Badge variant="secondary">Scheduled</Badge>
								</div>
							</Card>
						</a>
					{/each}
				</div>
			</div>
		{/if}

		<!-- Past Events -->
		{#if pastEvents.length > 0}
			<div>
				<h2 class="text-2xl font-bold mb-4">Past Events</h2>
				<div class="grid gap-4">
					{#each pastEvents.slice(0, 10) as event (event)}
						{@const ev = event as any}
						<a href="/courses/{course.slug}/events/{ev.event_number}" class="block group">
							<Card class="p-6 transition-all hover:shadow-lg hover:border-primary/50">
								<div class="flex items-center justify-between">
									<div class="flex-1">
										<h3
											class="text-xl font-semibold group-hover:text-primary transition-colors mb-2"
										>
											Event #{ev.event_number}
										</h3>
										<div class="flex items-center gap-4 text-sm text-muted-foreground">
											<div class="flex items-center gap-2">
												<Calendar class="w-4 h-4" />
												{new Date(ev.event_date || '').toLocaleDateString()}
											</div>
											{#if ev.total_finishers}
												<div class="flex items-center gap-2">
													<Users class="w-4 h-4" />
													{ev.total_finishers} finishers
												</div>
											{/if}
											{#if ev.weather_conditions}
												<Badge variant="outline" class="capitalize">
													{ev.weather_conditions}
													{#if ev.temperature}
														· {ev.temperature}°C
													{/if}
												</Badge>
											{/if}
										</div>
									</div>
									{#if ev.results_published}
										<Badge>Results Published</Badge>
									{:else}
										<Badge variant="outline">Pending</Badge>
									{/if}
								</div>
							</Card>
						</a>
					{/each}
				</div>
				{#if pastEvents.length > 10}
					<p class="text-sm text-muted-foreground text-center mt-4">
						Showing 10 of {pastEvents.length} past events
					</p>
				{/if}
			</div>
		{/if}

		{#if sortedEvents.length === 0}
			<Card class="p-12 text-center">
				<Calendar class="w-12 h-12 text-muted-foreground mx-auto mb-4" />
				<h3 class="text-xl font-semibold mb-2">No Events Yet</h3>
				<p class="text-muted-foreground">This course doesn't have any events recorded yet.</p>
			</Card>
		{/if}
	</div>
</div>
