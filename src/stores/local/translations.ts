import type { ProjectDashboardOutput, Translations } from '@aneuhold/core-ts-api-lib';
import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import LocalData from '$util/LocalData/LocalData';

function createTranslationsStore() {
  const initialTranslations = (browser ? LocalData.translations : null) ?? {};
  const { subscribe, set } = writable<Translations>(initialTranslations);

  const setTranslations = (newTranslations: Translations) => {
    set(newTranslations);
    LocalData.translations = newTranslations;
  };

  return {
    subscribe,
    set: setTranslations,
    /**
     * Applies the translations in the output of a get request or a WebSocket
     * push.
     *
     * @param output The API output
     */
    handleApiOutput: (output: ProjectDashboardOutput) => {
      if (output.translations) {
        setTranslations(output.translations);
      }
    }
  };
}

/**
 * The store for the translations used across the app.
 */
export const translations = createTranslationsStore();
