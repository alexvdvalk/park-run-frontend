import { generateDirectusTypes } from 'directus-sdk-typegen';


async function generateTypes() {
    const directusUrl = process.env.DIRECTUS_SERVER;
    const directusToken = process.env.DIRECTUS_TOKEN;

    if (!directusUrl || !directusToken) {
        console.error(
            'Error: DIRECTUS_SERVER or DIRECTUS_TOKEN is missing in the .env file.'
        );
        process.exit(1);
    }
    try {
        await generateDirectusTypes({
            outputPath: './src/lib/types/directus-schema.ts',
            directusUrl,
            directusToken
        });
        console.log('Types successfully generated!');
    } catch (error) {
        console.error('Failed to generate types:', error);
    }
}

generateTypes();