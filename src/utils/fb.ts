// This edition has no Firebase project, so sharing benchmarks and sending
// feedback through PocketPal's servers is off. Callers show this as an error.
const unavailable = async (): Promise<never> => {
  throw new Error('Not available in PocketPal Gemma');
};

export const initializeAppCheck: () => Promise<void> = unavailable;

export const getAppCheckToken: () => Promise<string> = unavailable;
