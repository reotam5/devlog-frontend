import { defaultNS, resources } from "./i18n";

type DefaultNamespace = typeof defaultNS;
type ResourceKeys = keyof typeof resources["en"][DefaultNamespace];

declare module "i18next" {
  interface CustomTypeOptions {
    resources: typeof resources["en"];
    defaultNS: DefaultNamespace;
    // This enforces key checking for t('...')
    returnNull: false;
    // This is the magic for key checking
    keySeparator: false;
  }
}