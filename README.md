# DAUST Messenger — Lab 3 (Expo Router)

Application React Native / Expo Router assemblant l'ensemble du **Lab 3** :

```text
app/
├── _layout.tsx                  ← Root Stack ((tabs) sans header + modale new-message)
├── new-message.tsx              ← Modale "New message"
└── (tabs)/
    ├── _layout.tsx              ← Tabs (Home / Contacts)
    ├── index.tsx                ← Écran d'accueil ("DAUST Messenger")
    └── contacts/
        ├── _layout.tsx          ← Stack interne pour l'onglet Contacts
        ├── index.tsx            ← Liste des contacts + lien "New"
        ├── [id].tsx             ← Fiche contact dynamique + bouton "Send a message"
        └── chat.tsx             ← Conversation avec son propre header et SafeAreaView
components/
├── ContactRow.tsx
└── Bubble.tsx
data/
└── contacts.ts
```

## Installation des dépendances

Dans le dossier du projet :

```bash
npm install
npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar expo-image
```

*(Si tu as déjà un projet Expo d'une autre version SDK pour Expo Go, lance `npx expo install --fix` après `npm install`, ou copie simplement les dossiers `app/`, `components/` et `data/` dans ton projet existant.)*

## Lancer le projet

```bash
npx expo start
```

Scanne le QR code avec **Expo Go** sur ton téléphone.

## Checklist de vérification (Step 11)

- [x] Deux onglets (`Home` et `Contacts`) indépendants
- [x] Taper un contact ouvre sa fiche `[id]` avec son nom dans le header
- [x] Retour depuis la fiche conserve la position de scroll dans la liste
- [x] `Send a message` ouvre la conversation avec **un seul header** (celui du chat)
- [x] Bouton retour Android identique au bouton retour du header
- [x] `New` ouvre la modale par-dessus la barre d'onglets
- [x] Aucun fichier non-écran dans `app/`
