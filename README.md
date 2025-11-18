# Todo App - React TypeScript

A modern, feature-rich Todo application built with React and TypeScript, designed with comprehensive testing in mind.

## Features

- ✅ **Add new tasks** with validation (no empty or duplicate tasks)
- ✅ **Mark tasks as complete/incomplete** with visual feedback
- ✅ **Delete tasks** with confirmation dialog
- ✅ **Load initial tasks** via mocked API with loading and error states
- ✅ **Accessible** with proper ARIA labels and semantic HTML
- ✅ **Type-safe** with full TypeScript support

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/          # React components
│   ├── TaskInput/     # Task input with validation
│   ├── TaskList/      # Task list container
│   ├── TaskItem/      # Individual task item
│   ├── DeleteConfirmation/  # Delete confirmation dialog
│   ├── LoadingState/  # Loading indicator
│   └── ErrorState/    # Error display with retry
├── services/          # API services
│   └── taskApi.ts     # Mock API for fetching tasks
├── types/             # TypeScript types
│   └── task.ts        # Task-related types
├── utils/             # Utility functions
│   └── validation.ts  # Task validation logic
├── App.tsx            # Main app component
└── main.tsx           # Application entry point
```

## Testing Considerations

This app is structured to support comprehensive testing:

### Unit Tests
- **Components**: Test individual components in isolation
- **Utils**: Test validation logic (`src/utils/validation.ts`)
- **Services**: Test API service behavior (`src/services/taskApi.ts`)

### Integration Tests
- **Component interactions**: Test TaskInput + TaskList integration
- **API integration**: Test loading states and error handling
- **State management**: Test task CRUD operations

### E2E Tests
- **User flows**: Add task → Toggle completion → Delete task
- **Error scenarios**: Handle API failures and retry
- **Validation flows**: Test empty/duplicate task prevention

## Key Testing Points

1. **Input Validation**: `validateTask()` function handles empty and duplicate checks
2. **API Mocking**: `fetchTasks()` simulates network requests with error handling
3. **State Management**: Centralized state in App component for easy testing
4. **User Interactions**: All actions are callback-based for testability
5. **Accessibility**: ARIA labels and roles for screen reader testing

## Technologies

- React 18
- TypeScript 5
- Vite
- CSS3 (no external UI libraries for maximum testability)

