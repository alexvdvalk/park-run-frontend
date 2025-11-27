<script lang="ts">
	import { getCourses } from '../../remotes/courses.remote';
	import Card from '$lib/components/ui/card.svelte';
	import Badge from '$lib/components/ui/badge.svelte';
	import { MapPin, Calendar, Users, TrendingUp } from '@lucide/svelte';

	const courses = await getCourses();
</script>

<svelte:head>
	<title>Parkrun Courses</title>
</svelte:head>

<div class="container mx-auto py-8 px-4">
	<div class="mb-8">
		<h1 class="text-4xl font-bold mb-2">Parkrun Courses</h1>
		<p class="text-muted-foreground">
			Explore all {courses.length} Parkrun courses and view their upcoming events
		</p>
	</div>

	<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
		{#each courses as course}
			<a href="/courses/{course.slug}" class="block group">
				<Card class="p-6 transition-all hover:shadow-lg hover:border-primary/50">
					<div class="flex items-start justify-between mb-4">
						<div>
							<h2 class="text-2xl font-bold mb-1 group-hover:text-primary transition-colors">
								{course.name}
							</h2>
							{#if course.status}
								<Badge variant={course.status === 'active' ? 'default' : 'outline'}>
									{course.status}
								</Badge>
							{/if}
						</div>
					</div>

					{#if course.location}
						<div class="flex items-center gap-2 text-sm text-muted-foreground mb-3">
							<MapPin class="w-4 h-4" />
							<span>{course.location}</span>
						</div>
					{/if}

					<div class="grid grid-cols-2 gap-4 mb-4">
						{#if course.terrain}
							<div class="flex items-center gap-2 text-sm">
								<TrendingUp class="w-4 h-4 text-muted-foreground" />
								<span class="capitalize">{course.terrain}</span>
							</div>
						{/if}

						{#if course.average_finishers}
							<div class="flex items-center gap-2 text-sm">
								<Users class="w-4 h-4 text-muted-foreground" />
								<span>~{course.average_finishers} runners</span>
							</div>
						{/if}
					</div>

					{#if course.first_event_date}
						<div class="flex items-center gap-2 text-xs text-muted-foreground">
							<Calendar class="w-3 h-3" />
							<span>First event: {new Date(course.first_event_date).toLocaleDateString()}</span>
						</div>
					{/if}

					{#if course.events && course.events.length > 0}
						<div class="mt-4 pt-4 border-t">
							<p class="text-sm text-muted-foreground">
								{course.events.length} event{course.events.length !== 1 ? 's' : ''} recorded
							</p>
						</div>
					{/if}

					{#if course.course_record_male || course.course_record_female}
						<div class="mt-4 pt-4 border-t">
							<p class="text-xs font-semibold mb-2">Course Records</p>
							<div class="grid grid-cols-2 gap-2 text-sm">
								{#if course.course_record_male}
									<div>
										<span class="text-muted-foreground">Male:</span>
										<span class="font-mono font-semibold ml-1">{course.course_record_male}</span>
									</div>
								{/if}
								{#if course.course_record_female}
									<div>
										<span class="text-muted-foreground">Female:</span>
										<span class="font-mono font-semibold ml-1">{course.course_record_female}</span>
									</div>
								{/if}
							</div>
						</div>
					{/if}
				</Card>
			</a>
		{/each}
	</div>
</div>
