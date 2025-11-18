# Ordem Paranormal RPG - Session Manager

A web application for managing RPG sessions based on the Ordem Paranormal RPG system.

## Features

### Game Master View
- Add and remove players from the session
- Real-time control of player stats (HP, Sanity, PE)
- Apply status effects to players (buffs, debuffs, conditions)
- Quick access to all player attributes and stats
- Full session management

### Player View
- Complete character sheet display
- Character attributes with modifiers
- Visual stat bars for HP, Sanity, and PE
- Skills list with training indicators
- Powers and rituals display
- Inventory management
- Active status effects tracking
- Character notes

## Technology Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Styling
- **Context API** - State management

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Usage

1. **Create a Session**: Enter a session name to start
2. **Switch Views**: Toggle between Game Master and Player views using the header buttons
3. **Game Master**:
   - Add players by entering their character name
   - Click on stat buttons (+/-) to modify player stats
   - Use "Aplicar Efeito" to add status effects to players
   - Remove players or effects as needed
4. **Player View**:
   - Select a character from the dropdown
   - View complete character sheet with all details
   - See active status effects and their durations

## Ordem Paranormal RPG System

This application implements the core mechanics of Ordem Paranormal RPG:

- **Attributes**: Agility, Strength, Intelligence, Presence, Vigor
- **Stats**: HP (Hit Points), Sanity, PE (Paranormal Energy)
- **Skills**: 27 skills with training system
- **NEX**: Exposure level system
- **Status Effects**: Buffs, debuffs, and conditions

## Project Structure

```
src/
├── components/          # React components
│   ├── GMView.tsx      # Game Master interface
│   └── PlayerView.tsx  # Player character sheet
├── context/            # React context for state management
│   └── SessionContext.tsx
├── types/              # TypeScript type definitions
│   └── character.ts
├── utils/              # Utility functions
│   └── characterUtils.ts
├── App.tsx            # Main application component
└── index.css          # Global styles
```

## License

This project is for educational and personal use.

## Credits

Based on the Ordem Paranormal RPG system created by Cellbit and published by Jambô Editora.
