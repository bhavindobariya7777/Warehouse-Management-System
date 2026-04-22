# WMS - Warehouse Management System

A modern micro-frontend architecture for a Warehouse Management System built with React, Vite, and Module Federation.

## Architecture Overview

This project implements a micro-frontend pattern using Vite and Module Federation, allowing for independent development and deployment of different warehouse management modules.

### Micro-Frontends

- **wms-shell** (Port 3000) - Main application shell that orchestrates all micro-frontends
- **wms-inbound** (Port 3001) - Inbound logistics and receiving operations
- **wms-outbound** (Port 3002) - Outbound logistics and shipping operations  
- **wms-shared** (Port 3003) - Shared components library used across all micro-frontends

## Technology Stack

- **React 19** - UI framework
- **Vite 7** - Build tool and development server
- **Material-UI** - Component library
- **Module Federation** - Micro-frontend architecture
- **Yarn Workspaces** - Monorepo management

## Getting Started

### Prerequisites

- Node.js 18+ 
- Yarn package manager

### Installation

```bash
# Install dependencies for all workspaces
yarn install
```

### Development

#### Option 1: Hybrid Development (Recommended)
Builds micro-frontends in preview mode while running shell in development mode:

```bash
yarn dev
```

#### Option 2: Full Development Mode
Runs all services in development mode (may have federation issues):

```bash
yarn dev:all
```

#### Option 3: Individual Services

```bash
# Start shell only
yarn dev:shell

# Start micro-frontends only
yarn dev:micro

# Start individual workspace
yarn workspace wms-shell run dev
yarn workspace wms-inbound run dev
yarn workspace wms-outbound run dev
yarn workspace wms-shared run dev
```

### Build

```bash
# Production build
yarn build

# Development build
yarn build:dev

# Build micro-frontends only
yarn build:micro

# Build individual workspace
yarn workspace wms-shell run build
yarn workspace wms-inbound run build
yarn workspace wms-outbound run build
yarn workspace wms-shared run build
```

### Preview

```bash
# Preview all built micro-frontends
yarn preview:micro

# Preview individual workspace
yarn workspace wms-shell run preview
yarn workspace wms-inbound run preview
yarn workspace wms-outbound run preview
yarn workspace wms-shared run preview
```

## Project Structure

```
wms/
|-- wms-shell/           # Main application shell
|   |-- src/
|   |   |-- App.jsx
|   |   |-- main.jsx
|   |-- vite.config.js
|   |-- package.json
|-- wms-inbound/         # Inbound operations micro-frontend
|   |-- src/
|   |   |-- components/
|   |   |   |-- InboundSamplePage.jsx
|   |-- vite.config.js
|   |-- package.json
|-- wms-outbound/        # Outbound operations micro-frontend
|   |-- src/
|   |   |-- components/
|   |   |   |-- OutboundSamplePage.jsx
|   |-- vite.config.js
|   |-- package.json
|-- wms-shared/          # Shared components library
|   |-- src/
|   |   |-- components/
|   |   |   |-- Button.jsx
|   |   |   |-- TextField.jsx
|   |   |   |-- Dropdown.jsx
|   |   |   |-- Drawer.jsx
|   |   |   |-- DataTable.jsx
|   |-- vite.config.js
|   |-- package.json
|-- package.json         # Root package with workspace scripts
|-- README.md
```

## Module Federation Configuration

### Shell (wms-shell)
- Consumes micro-frontends as remotes
- Manages routing and layout
- Shares dependencies (React, MUI, Emotion)

### Micro-Frontends (wms-inbound, wms-outbound)
- Expose components to shell
- Consume shared components from wms-shared
- Use eager loading for shared dependencies

### Shared Components (wms-shared)
- Exposes reusable UI components
- No external dependencies beyond shared libraries

## Environment Variables

Each micro-frontend can be configured with environment variables:

- `VITE_SHELL_PORT` - Shell port (default: 3000)
- `VITE_INBOUND_PORT` - Inbound port (default: 3001)
- `VITE_OUTBOUND_PORT` - Outbound port (default: 3002)
- `VITE_SHARED_PORT` - Shared port (default: 3003)
- `VITE_INBOUND_APP_URL` - Inbound remote entry URL
- `VITE_OUTBOUND_APP_URL` - Outbound remote entry URL
- `VITE_SHARED_COMPONENTS_URL` - Shared components remote entry URL

## Available Scripts

- `yarn build` - Build all workspaces for production
- `yarn build:dev` - Build all workspaces for development
- `yarn build:prod` - Build all workspaces for production
- `yarn build:micro` - Build only micro-frontends
- `yarn dev` - Start hybrid development mode
- `yarn dev:all` - Start all services in development
- `yarn dev:micro` - Start only micro-frontends
- `yarn dev:shell` - Start only shell
- `yarn preview:micro` - Preview built micro-frontends
- `yarn lint` - Lint all workspaces
- `yarn clean` - Clean all build artifacts

## Development Workflow

1. **Feature Development**: Work on individual micro-frontends independently
2. **Integration Testing**: Use `yarn dev` to test integration
3. **Building**: Use `yarn build` for production builds
4. **Deployment**: Each micro-frontend can be deployed independently

## Benefits of This Architecture

- **Independent Development**: Teams can work on different modules simultaneously
- **Technology Flexibility**: Each micro-frontend can use different versions of dependencies
- **Scalability**: Easy to add new modules or replace existing ones
- **Deployment Independence**: Deploy individual modules without affecting others
- **Code Sharing**: Shared components library ensures consistency

## Troubleshooting

### Common Issues

1. **Module Federation Errors**: Ensure all micro-frontends are built and running
2. **Port Conflicts**: Check if ports 3000-3003 are available
3. **Dependency Conflicts**: Use yarn workspaces to manage shared dependencies

### Development Tips

- Use `yarn build:micro` before starting shell in development mode
- Check browser console for module federation errors
- Verify remote entry URLs are accessible in browser

## Contributing

1. Create feature branches for individual micro-frontends
2. Test integration with shell before merging
3. Follow naming conventions for new components
4. Update documentation for new features

## License

MIT License - see LICENSE file for details
