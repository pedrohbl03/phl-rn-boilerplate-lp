"use client";

import Link from "next/link";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Callout } from "@/components/docs/Callout";

export default function LanguageGuidePage() {
  return (
    <div className="prose prose-invert prose-slate max-w-none">
      <h1>Add a New Language</h1>
      <p className="lead">
        Step-by-step guide to add a new language to your app.
      </p>

      <h2>Step 1: Create Translation File</h2>
      <p>Create a new JSON file for your language:</p>

      <CodeBlock language="bash">
{`# Create French translation file
touch src/i18n/locales/fr.json`}
      </CodeBlock>

      <CodeBlock language="json" title="src/i18n/locales/fr.json">
{`{
  "common": {
    "welcome": "Bienvenue",
    "loading": "Chargement...",
    "error": "Une erreur s'est produite",
    "save": "Enregistrer",
    "cancel": "Annuler",
    "delete": "Supprimer",
    "edit": "Modifier"
  },
  "auth": {
    "login": "Connexion",
    "logout": "Déconnexion",
    "email": "E-mail",
    "password": "Mot de passe",
    "forgotPassword": "Mot de passe oublié ?",
    "noAccount": "Vous n'avez pas de compte ?",
    "signUp": "S'inscrire"
  },
  "home": {
    "title": "Accueil",
    "greeting": "Bonjour, {{name}} !",
    "taskCount": "Vous avez {{count}} tâche",
    "taskCount_plural": "Vous avez {{count}} tâches"
  }
}`}
      </CodeBlock>

      <Callout type="warning">
        Make sure all keys match your existing language files!
      </Callout>

      <h2>Step 2: Register Language</h2>
      <p>Add the language to i18n configuration:</p>

      <CodeBlock language="typescript" title="src/i18n/index.ts">
{`import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

// Import all language files
import en from './locales/en.json';
import pt from './locales/pt.json';
import es from './locales/es.json';
import fr from './locales/fr.json'; // ✅ Add this

const resources = {
  en: { translation: en },
  pt: { translation: pt },
  es: { translation: es },
  fr: { translation: fr }, // ✅ Add this
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: Localization.locale.split('-')[0],
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;`}
      </CodeBlock>

      <h2>Step 3: Update Language Selector</h2>
      <p>Add the language option to your UI:</p>

      <CodeBlock language="typescript">
{`const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' }, // ✅ Add this
];

export function LanguageSelector() {
  const { i18n } = useTranslation();

  return (
    <View className="gap-2">
      {languages.map((lang) => (
        <Pressable
          key={lang.code}
          onPress={() => i18n.changeLanguage(lang.code)}
          className={cn(
            'p-4 rounded-lg flex-row items-center gap-3',
            i18n.language === lang.code
              ? 'bg-blue-500'
              : 'bg-slate-200 dark:bg-slate-700'
          )}
        >
          <Text className="text-2xl">{lang.flag}</Text>
          <Text
            className={cn(
              'font-semibold',
              i18n.language === lang.code
                ? 'text-white'
                : 'text-slate-900 dark:text-white'
            )}
          >
            {lang.name}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}`}
      </CodeBlock>

      <h2>Step 4: Add Date Locale (Optional)</h2>
      <p>For date formatting with <code>date-fns</code>:</p>

      <CodeBlock language="bash">
{`npm install date-fns`}
      </CodeBlock>

      <CodeBlock language="typescript">
{`import { format } from 'date-fns';
import { enUS, ptBR, es, fr } from 'date-fns/locale';

const locales = {
  en: enUS,
  pt: ptBR,
  es,
  fr, // ✅ Add this
};

export function useDateFormatter() {
  const { i18n } = useTranslation();
  const locale = locales[i18n.language as keyof typeof locales];

  return {
    formatDate: (date: Date, pattern: string = 'PP') =>
      format(date, pattern, { locale }),
  };
}`}
      </CodeBlock>

      <h2>Step 5: Update TypeScript Types (Optional)</h2>
      <p>For type safety, update your i18n types:</p>

      <CodeBlock language="typescript" title="src/i18n/types.ts">
{`import en from './locales/en.json';

export type TranslationKeys = typeof en;
export type SupportedLanguage = 'en' | 'pt' | 'es' | 'fr'; // ✅ Add 'fr'

declare module 'react-i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: {
      translation: TranslationKeys;
    };
  }
}`}
      </CodeBlock>

      <h2>Validation Checklist</h2>
      <div className="not-prose space-y-3 my-6">
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ All keys translated</h4>
          <p className="text-slate-400 text-sm">
            Make sure every key from your base language (en) is present
          </p>
        </div>
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Pluralization forms</h4>
          <p className="text-slate-400 text-sm">
            Add <code>_plural</code> variants where needed
          </p>
        </div>
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ Test UI layout</h4>
          <p className="text-slate-400 text-sm">
            Some languages have longer words - ensure UI doesn't break
          </p>
        </div>
        <div className="glass rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">✅ RTL support (if needed)</h4>
          <p className="text-slate-400 text-sm">
            For Arabic/Hebrew, enable RTL layout support
          </p>
        </div>
      </div>

      <h2>RTL Languages (Arabic, Hebrew)</h2>
      <p>For right-to-left languages:</p>

      <CodeBlock language="typescript">
{`import { I18nManager } from 'react-native';

// In your app initialization
useEffect(() => {
  const rtlLanguages = ['ar', 'he'];
  const isRTL = rtlLanguages.includes(i18n.language);
  
  if (I18nManager.isRTL !== isRTL) {
    I18nManager.forceRTL(isRTL);
    // Restart app for changes to take effect
    // RNRestart.Restart();
  }
}, [i18n.language]);`}
      </CodeBlock>

      <h2>Testing</h2>
      <p>Test your new language:</p>

      <CodeBlock language="typescript">
{`// In your app
import { useTranslation } from 'react-i18next';

export function TestScreen() {
  const { i18n, t } = useTranslation();

  return (
    <View className="p-4">
      <Text>Current language: {i18n.language}</Text>
      
      <Pressable onPress={() => i18n.changeLanguage('fr')}>
        <Text>Switch to French</Text>
      </Pressable>
      
      <Text>{t('common.welcome')}</Text>
      <Text>{t('auth.login')}</Text>
    </View>
  );
}`}
      </CodeBlock>

      <h2>Tools & Tips</h2>
      
      <h3>Translation Tools</h3>
      <ul>
        <li><strong>i18n-ally</strong> - VS Code extension for managing translations</li>
        <li><strong>Crowdin</strong> - Collaborative translation platform</li>
        <li><strong>Lokalise</strong> - Translation management system</li>
      </ul>

      <h3>Best Practices</h3>
      <div className="not-prose space-y-2 my-4">
        <div className="flex items-start gap-2">
          <span className="text-green-400">✓</span>
          <p className="text-slate-300 text-sm">
            Keep base language (en) as source of truth
          </p>
        </div>
        <div className="flex items-start gap-2">
          <span className="text-green-400">✓</span>
          <p className="text-slate-300 text-sm">
            Use professional translators for production apps
          </p>
        </div>
        <div className="flex items-start gap-2">
          <span className="text-green-400">✓</span>
          <p className="text-slate-300 text-sm">
            Test with native speakers
          </p>
        </div>
        <div className="flex items-start gap-2">
          <span className="text-green-400">✓</span>
          <p className="text-slate-300 text-sm">
            Consider cultural differences (dates, currency, images)
          </p>
        </div>
      </div>

      <Callout type="success">
        You can also use tools like Google Translate API to auto-translate strings during development.
      </Callout>

      <h2>Next Steps</h2>
      <div className="not-prose grid gap-4 mt-8">
        <Link
          href="/docs/concepts/i18n"
          className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
        >
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
            Internationalization →
          </h3>
          <p className="text-slate-400 text-sm">
            Learn more about i18n features
          </p>
        </Link>
      </div>
    </div>
  );
}
