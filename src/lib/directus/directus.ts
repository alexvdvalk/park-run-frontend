import { getRequestEvent } from '$app/server';
import { DIRECTUS_SERVER, DIRECTUS_TOKEN } from '$env/static/private';
import type { Schema } from '$lib/types/directus-schema';
import { createDirectus, rest, staticToken } from '@directus/sdk';

export const getDirectusServerSideClient = async () => {
    const url = DIRECTUS_SERVER;
    const token = DIRECTUS_TOKEN;

    if (!url || !token) {
        throw new Error('DIRECTUS_SERVER or DIRECTUS_TOKEN is not set');
    }

    // Sveltekit Magic to get the fetch function
    const { fetch } = getRequestEvent();

    const options = { globals: { fetch } }


    return createDirectus<Schema>(url, options)
        .with(rest())
        .with(staticToken(token));

}