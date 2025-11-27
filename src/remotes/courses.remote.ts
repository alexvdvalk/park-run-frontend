import { getDirectusServerSideClient } from '$lib/directus/directus';
import { query } from '$app/server';
import { readItems } from '@directus/sdk';
import * as v from 'valibot';

export const getCourses = query(async () => {
    const directus = await getDirectusServerSideClient();
    const courses = await directus.request(
        readItems('courses', {
            fields: ['*', { events: ['*'] }],
            sort: ['name']
        })
    );
    return courses;
});

export const getCourseBySlug = query(v.string(), async (slug) => {
    const directus = await getDirectusServerSideClient();
    const courses = await directus.request(
        readItems('courses', {
            fields: [
                '*',
                {
                    events: [
                        '*',
                        {
                            results: ['id']
                        }
                    ]
                }
            ],
            filter: {
                slug: { _eq: slug }
            },
            limit: 1
        })
    );

    if (!courses || courses.length === 0) {
        throw new Error('Course not found');
    }

    return courses[0];
});
