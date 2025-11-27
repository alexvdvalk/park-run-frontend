import { getDirectusServerSideClient } from '$lib/directus/directus';
import { query } from '$app/server';
import { readItems } from '@directus/sdk';
import * as v from 'valibot';

export const getEventByNumber = query(
    v.object({
        courseSlug: v.string(),
        eventNumber: v.number()
    }),
    async ({ courseSlug, eventNumber }) => {
        const directus = await getDirectusServerSideClient();

        // First get the course ID
        const courses = await directus.request(
            readItems('courses', {
                fields: ['id', 'name', 'slug'],
                filter: {
                    slug: { _eq: courseSlug }
                },
                limit: 1
            })
        );

        if (!courses || courses.length === 0) {
            throw new Error('Course not found');
        }

        const courseId = courses[0].id;

        // Then get the event
        const events = await directus.request(
            readItems('weekly_events', {
                fields: [
                    '*',
                    {
                        course: ['*']
                    },
                    {
                        results: [
                            '*',
                            {
                                user: ['first_name', 'last_name', 'parkrun_id', 'gender']
                            }
                        ]
                    },
                    {
                        volunteers: [
                            '*',
                            {
                                user: ['first_name', 'last_name', 'parkrun_id']
                            },
                            {
                                role: ['name', 'icon', 'color']
                            }
                        ]
                    },
                    {
                        first_male_finisher: ['first_name', 'last_name', 'parkrun_id']
                    },
                    {
                        first_female_finisher: ['first_name', 'last_name', 'parkrun_id']
                    }
                ],
                filter: {
                    course: { _eq: courseId },
                    event_number: { _eq: eventNumber }
                },
                limit: 1
            })
        );

        if (!events || events.length === 0) {
            throw new Error('Event not found');
        }

        return events[0];
    }
);

