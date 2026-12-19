# Studora

Studora is a modern, offline-first student productivity app that brings assignments, deadlines, expenses, and notes into one organized workspace.

**Repository:** https://github.com/Utakrshraj/Studora
**Platform:** Android, iOS, and Web

## Overview

Studora helps students plan academic work and manage everyday study tasks from a clean, responsive interface. It includes a dashboard, assignment tracker, deadline manager, expense tracker, notes, local reminders, and light and dark themes.

Data is stored locally with AsyncStorage. This version does not require authentication or a backend.

## Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Cross-platform mobile application framework |
| Expo | Development, build, and runtime tooling |
| React | Component-based user interface development |
| React Navigation | Stack and bottom-tab navigation |
| AsyncStorage | Persistent local application data |
| Expo Notifications | Local reminder support |
| Expo Font | Custom Poppins font loading |
| Expo Vector Icons | Interface and navigation icons |
| React Native Web | Browser and web rendering support |
| JavaScript | Application logic and components |

## Key Features

- Central dashboard with pending tasks, expense totals, and recent notes
- Assignment and deadline management with search and status filters
- Hard-copy and soft-copy submission checklists
- Assignment detail, edit, and completion screens
- Expense tracking with categories, search, totals, and form entry
- Note creation, editing, deletion, search, and pinning
- Local reminder scheduling with Expo Notifications
- Persistent light and dark appearance settings
- Offline-first local storage with AsyncStorage
- Responsive navigation for mobile and web

## Project Screenshots

### Dashboard

![Studora Dashboard](./screenshots/dashboard.png)

### Deadlines

![Studora Deadlines](./screenshots/deadlines.png)

### Notes

![Studora Notes](./screenshots/notes.png)

To add or update screenshots:

1. Create a `screenshots` directory in the repository root.
2. Add image files such as `dashboard.png`, `deadlines.png`, or `expenses.png`.
3. Commit and push the files to GitHub.
4. Reference an image in Markdown using `![Description](./screenshots/filename.png)`.

## Project Structure

```text
Studora/
├── App.js
├── app.json
├── babel.config.js
├── package.json
├── package-lock.json
├── screenshots/
│   ├── dashboard.png
│   ├── deadlines.png
│   └── notes.png
└── src/
    ├── components/
    │   ├── Typography.js
    │   └── UI.js
    ├── context/
    │   └── HubContext.js
    ├── screens/
    │   ├── AssignmentDetailsScreen.js
    │   ├── AssignmentFormScreen.js
    │   ├── DashboardScreen.js
    │   ├── DeadlinesScreen.js
    │   ├── ExpenseFormScreen.js
    │   ├── ExpensesScreen.js
    │   ├── NoteFormScreen.js
    │   ├── NotesScreen.js
    │   └── SettingsScreen.js
    ├── theme.js
    └── utils.js
```

## Installation and Setup

### Prerequisites

- Node.js 18 or newer
- npm
- Expo Go on Android or a compatible emulator/simulator
- A modern web browser for the web version

### Clone the Repository

```bash
git clone https://github.com/Utakrshraj/Studora.git
cd Studora
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm start
```

Use the Expo development menu to open the app in Expo Go, an emulator, a simulator, or a web browser.

## Running and Development

| Command | Description |
|---|---|
| `npm start` | Start the Expo development server |
| `npm run android` | Open the app on Android |
| `npm run ios` | Open the app on iOS |
| `npm run web` | Start the app in a web browser |

### Development Notes

- Reminder notifications require notification permission and are best tested on a physical device.
- Dates are stored and entered in `YYYY-MM-DD` format.
- The starter data is demo content and can be changed or deleted in the app.
- A dedicated lint script is not currently included in `package.json`.
- Expo can be used for native builds and web exports; see the official documentation below.

## Resources

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Documentation](https://reactnavigation.org/docs/getting-started)
- [React Native AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
- [Expo Notifications](https://docs.expo.dev/versions/latest/sdk/notifications/)
- [Expo Font](https://docs.expo.dev/versions/latest/sdk/font/)
- [React Native Web](https://necolas.github.io/react-native-web/docs/)
- [Poppins on Google Fonts](https://fonts.google.com/specimen/Poppins)

## Contributors

- Utkarsh Tiwary — Project developer and maintainer
- Project: Studora - All-in-One Student Hub

Additional contributors can be added as development continues.

## License

Studora is intended for educational and development purposes.

License details can be added later. Before redistribution or commercial use, select an appropriate open-source license and add a `LICENSE` file to the repository.
