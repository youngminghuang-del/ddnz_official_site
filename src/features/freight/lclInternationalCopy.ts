import th from './locales/lcl/th.json';
import ru from './locales/lcl/ru.json';
import fr from './locales/lcl/fr.json';
import ar from './locales/lcl/ar.json';
import pt from './locales/lcl/pt.json';
import tr from './locales/lcl/tr.json';

export const lclInternationalCopy = { th, ru, fr, ar, pt, tr };
export type LclExtraLocale = keyof typeof lclInternationalCopy;
