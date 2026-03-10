import {genkit, Plugin} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

const plugins: Plugin<any>[] = [];

// Only initialize the Google AI plugin if an API key is provided.
// This allows the app to run locally without an API key, although AI features will not work.
if (process.env.GOOGLE_API_KEY) {
  plugins.push(googleAI());
}

export const ai = genkit({
  plugins,
  model: 'googleai/gemini-1.5-flash',
});
