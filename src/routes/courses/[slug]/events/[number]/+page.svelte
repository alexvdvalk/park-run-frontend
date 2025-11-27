<script lang="ts">
	import { page } from '$app/stores';
	import { getEventByNumber } from '../../../../../remotes/events.remote';
	import Card from '$lib/components/ui/card.svelte';
	import Badge from '$lib/components/ui/badge.svelte';
	import Button from '$lib/components/ui/button.svelte';
	import {
		Calendar,
		Users,
		Trophy,
		ArrowLeft,
		Cloud,
		Thermometer,
		Award,
		Heart
	} from '@lucide/svelte';

	const slug = $page.params.slug!;
	const { params } = $props();
	const eventNumber = parseInt(params.number!);
	const event = $derived(await getEventByNumber({ courseSlug: slug, eventNumber }));

	// Sort results by position
	const sortedResults = $derived(
		event.results?.slice().sort((a, b) => (a.position || 0) - (b.position || 0)) || []
	);

	// Filter by gender
	let genderFilter = $state<'all' | 'male' | 'female'>('all');
	const filteredResults = $derived(
		genderFilter === 'all'
			? sortedResults
			: sortedResults.filter((r) => r.user?.gender === genderFilter)
	);
</script>

<svelte:head>
	<title>Event #{event.event_number} - {event.course?.name} - Parkrun</title>
</svelte:head>

<div class="container mx-auto py-8 px-4">
	<!-- Breadcrumb -->
	<div class="mb-6">
		<Button variant="ghost" size="sm" onclick={() => window.history.back()}>
			<ArrowLeft class="w-4 h-4" />
			Back to {event.course?.name}
		</Button>
	</div>

	<!-- Event Header -->
	<div class="mb-8">
		<div class="flex items-start justify-between mb-4">
			<div>
				<h1 class="text-4xl font-bold mb-2">
					{event.course?.name} Event #{event.event_number}
				</h1>
				<div class="flex items-center gap-4 text-lg text-muted-foreground">
					<div class="flex items-center gap-2">
						<Calendar class="w-5 h-5" />
						{new Date(event.event_date || '').toLocaleDateString('en-US', {
							weekday: 'long',
							year: 'numeric',
							month: 'long',
							day: 'numeric'
						})}
					</div>
					{#if event.start_time}
						<span>@ {event.start_time}</span>
					{/if}
				</div>
			</div>
			{#if event.status}
				<Badge
					variant={event.status === 'completed'
						? 'default'
						: event.status === 'cancelled'
							? 'destructive'
							: 'secondary'}
				>
					{event.status}
				</Badge>
			{/if}
		</div>

		<!-- Event Stats Grid -->
		<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
			{#if event.total_finishers}
				<Card class="p-4">
					<div class="flex items-center gap-3">
						<div class="p-2 bg-primary/10 rounded-lg">
							<Users class="w-5 h-5 text-primary" />
						</div>
						<div>
							<p class="text-sm text-muted-foreground">Total Finishers</p>
							<p class="text-2xl font-bold">{event.total_finishers}</p>
						</div>
					</div>
				</Card>
			{/if}

			{#if event.total_volunteers}
				<Card class="p-4">
					<div class="flex items-center gap-3">
						<div class="p-2 bg-primary/10 rounded-lg">
							<Heart class="w-5 h-5 text-primary" />
						</div>
						<div>
							<p class="text-sm text-muted-foreground">Volunteers</p>
							<p class="text-2xl font-bold">{event.total_volunteers}</p>
						</div>
					</div>
				</Card>
			{/if}

			{#if event.weather_conditions}
				<Card class="p-4">
					<div class="flex items-center gap-3">
						<div class="p-2 bg-primary/10 rounded-lg">
							<Cloud class="w-5 h-5 text-primary" />
						</div>
						<div>
							<p class="text-sm text-muted-foreground">Weather</p>
							<p class="font-semibold capitalize">{event.weather_conditions}</p>
						</div>
					</div>
				</Card>
			{/if}

			{#if event.temperature !== null && event.temperature !== undefined}
				<Card class="p-4">
					<div class="flex items-center gap-3">
						<div class="p-2 bg-primary/10 rounded-lg">
							<Thermometer class="w-5 h-5 text-primary" />
						</div>
						<div>
							<p class="text-sm text-muted-foreground">Temperature</p>
							<p class="text-2xl font-bold">{event.temperature}°C</p>
						</div>
					</div>
				</Card>
			{/if}
		</div>

		<!-- Winners -->
		{#if event.first_male_finisher || event.first_female_finisher}
			<Card class="p-6 mb-6 bg-linear-to-br from-yellow-500/10 to-yellow-600/10">
				<div class="flex items-center gap-2 mb-4">
					<Trophy class="w-5 h-5 text-yellow-600" />
					<h2 class="text-xl font-bold">Winners</h2>
				</div>
				<div class="grid md:grid-cols-2 gap-6">
					{#if event.first_male_finisher}
						<div>
							<p class="text-sm text-muted-foreground mb-1">First Male</p>
							<p class="text-xl font-bold">
								{event.first_male_finisher.first_name}
								{event.first_male_finisher.last_name}
							</p>
							<p class="text-sm text-muted-foreground">
								{event.first_male_finisher.parkrun_id}
							</p>
						</div>
					{/if}
					{#if event.first_female_finisher}
						<div>
							<p class="text-sm text-muted-foreground mb-1">First Female</p>
							<p class="text-xl font-bold">
								{event.first_female_finisher.first_name}
								{event.first_female_finisher.last_name}
							</p>
							<p class="text-sm text-muted-foreground">
								{event.first_female_finisher.parkrun_id}
							</p>
						</div>
					{/if}
				</div>
			</Card>
		{/if}

		{#if event.event_director}
			<Card class="p-4 mb-6">
				<p class="text-sm text-muted-foreground">Event Director</p>
				<p class="font-semibold">{event.event_director}</p>
			</Card>
		{/if}
	</div>

	<!-- Results Section -->
	{#if event.results && event.results.length > 0}
		<div class="mb-8">
			<div class="flex items-center justify-between mb-4">
				<h2 class="text-2xl font-bold">Results</h2>
				<div class="flex gap-2">
					<Button
						variant={genderFilter === 'all' ? 'default' : 'outline'}
						size="sm"
						onclick={() => (genderFilter = 'all')}
					>
						All ({sortedResults.length})
					</Button>
					<Button
						variant={genderFilter === 'male' ? 'default' : 'outline'}
						size="sm"
						onclick={() => (genderFilter = 'male')}
					>
						Male ({sortedResults.filter((r) => r.user?.gender === 'male').length})
					</Button>
					<Button
						variant={genderFilter === 'female' ? 'default' : 'outline'}
						size="sm"
						onclick={() => (genderFilter = 'female')}
					>
						Female ({sortedResults.filter((r) => r.user?.gender === 'female').length})
					</Button>
				</div>
			</div>

			<Card class="overflow-hidden">
				<div class="overflow-x-auto">
					<table class="w-full">
						<thead class="bg-muted/50 border-b">
							<tr>
								<th class="text-left p-4 font-semibold">Pos</th>
								<th class="text-left p-4 font-semibold">Name</th>
								<th class="text-left p-4 font-semibold">Time</th>
								<th class="text-left p-4 font-semibold">Age Cat</th>
								<th class="text-left p-4 font-semibold">Gender Pos</th>
								<th class="text-left p-4 font-semibold">Notes</th>
							</tr>
						</thead>
						<tbody>
							{#each filteredResults as result, i}
								<tr
									class="border-b hover:bg-muted/30 transition-colors"
									class:bg-yellow-500={result.position && result.position <= 3}
								>
									<td class="p-4">
										<div class="flex items-center gap-2">
											<span class="font-bold">{result.position}</span>
											{#if result.position === 1}
												<Trophy class="w-4 h-4 text-yellow-600" />
											{:else if result.position === 2}
												<Trophy class="w-4 h-4 text-gray-400" />
											{:else if result.position === 3}
												<Trophy class="w-4 h-4 text-amber-700" />
											{/if}
										</div>
									</td>
									<td class="p-4">
										<div>
											<p class="font-semibold">
												{result.user?.first_name}
												{result.user?.last_name}
											</p>
											<p class="text-sm text-muted-foreground">
												{result.user?.parkrun_id}
											</p>
										</div>
									</td>
									<td class="p-4">
										<span class="font-mono font-bold text-lg">{result.finish_time}</span>
									</td>
									<td class="p-4">
										{#if result.age_category}
											<Badge variant="outline">{result.age_category}</Badge>
										{/if}
									</td>
									<td class="p-4">
										{#if result.gender_position}
											<span class="text-muted-foreground">{result.gender_position}</span>
										{/if}
									</td>
									<td class="p-4">
										<div class="flex gap-2 flex-wrap">
											{#if result.is_pb}
												<Badge variant="default" class="bg-green-600">
													<Award class="w-3 h-3" />
													PB
												</Badge>
											{/if}
											{#if result.is_first_timer}
												<Badge variant="secondary">First Timer</Badge>
											{/if}
											{#if result.achievement_milestone}
												<Badge variant="default" class="bg-purple-600">
													{result.achievement_milestone} Runs
												</Badge>
											{/if}
										</div>
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</Card>
		</div>
	{/if}

	<!-- Volunteers Section -->
	{#if event.volunteers && event.volunteers.length > 0}
		<div>
			<h2 class="text-2xl font-bold mb-4">Volunteers</h2>
			<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
				{#each event.volunteers as volunteer}
					<Card class="p-4">
						<div class="flex items-start gap-3">
							<div class="p-2 bg-primary/10 rounded-lg">
								<Heart class="w-5 h-5 text-primary" />
							</div>
							<div class="flex-1">
								<p class="font-semibold">
									{volunteer.user?.first_name}
									{volunteer.user?.last_name}
								</p>
								<p class="text-sm text-muted-foreground mb-1">
									{volunteer.user?.parkrun_id}
								</p>
								{#if volunteer.role}
									<Badge variant="outline" style="background-color: {volunteer.role.color}15">
										{volunteer.role.name}
									</Badge>
								{/if}
								{#if volunteer.notes}
									<p class="text-xs text-muted-foreground mt-2">{volunteer.notes}</p>
								{/if}
							</div>
						</div>
					</Card>
				{/each}
			</div>
		</div>
	{/if}

	{#if event.notes}
		<Card class="p-6 mt-6">
			<h3 class="font-semibold mb-2">Event Notes</h3>
			<p class="text-muted-foreground">{event.notes}</p>
		</Card>
	{/if}
</div>
