import type { Translations } from '@aneuhold/core-ts-api-lib';

/**
 * Translates keys from a set of translations, falling back to `###key###`
 * when a key is missing.
 *
 * To use this class in a component, derive it from the translations store:
 *
 * ```ts
 * import { translations } from '$stores/local/translations';
 * import TR from '$util/TR';
 *
 * let tr = $derived(new TR($translations));
 * ```
 */
export default class TR {
  constructor(private translations: Translations) {}

  key(keyName: string) {
    try {
      return this.translations[keyName].value;
    } catch {
      return `###${keyName}###`;
    }
  }
}
