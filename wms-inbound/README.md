# AI4WMS Inbound Application

This is the Inbound module of the AI4WMS (AI for Warehouse Management System) application. It demonstrates the use of shared components from the ai4wms-shared micro-frontend.

## Features

### New Inbound Shipment Form
The application includes a comprehensive form for creating new inbound shipments with the following fields:

- **Shipment ID** (required) - Unique identifier for the shipment
- **Supplier** (required) - Name of the supplier
- **Status** (required) - Current status (Pending, In Transit, Received, Delayed)
- **Priority** (required) - Priority level (High, Medium, Low)
- **Category** (required) - Product category (Electronics, Components, Industrial, etc.)
- **Number of Items** (required) - Total number of items in the shipment
- **Total Value** (required) - Monetary value of the shipment
- **Expected Arrival (ETA)** (required) - Expected delivery date
- **Description** (optional) - Additional details about the shipment

### Shared Components Used

All form components are imported from the `ai4wms-shared` micro-frontend:

- **SharedTextField** - Enhanced text input with validation and styling
- **SharedDropdown** - Customizable select component with error handling
- **SharedButton** - Enhanced button with loading states and animations
- **SharedDataTable** - Full-featured data table with sorting and pagination

### Form Features

- **Real-time validation** - Fields are validated as you type
- **Error handling** - Clear error messages for invalid inputs
- **Loading states** - Submit button shows loading state during form submission
- **Form reset** - Reset button to clear all form fields
- **Responsive design** - Works on desktop and mobile devices

## Getting Started

1. Make sure the shared components server is running on port 3003
2. Install dependencies: `yarn install`
3. Start the development server: `yarn dev`
4. Open http://localhost:3001 in your browser

## Development

The form demonstrates best practices for:
- Form state management with React hooks
- Input validation and error handling
- Integration with shared micro-frontend components
- Responsive UI design with Material-UI Grid system
- Loading states and user feedback

## Environment Variables

- `VITE_PORT` - Port for the inbound application (default: 3001)
- `VITE_SHARED_COMPONENTS_URL` - URL for the shared components micro-frontend

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh