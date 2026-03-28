# TransitPulse

TransitPulse is a lightweight operations dashboard for monitoring assets, tickets, and energy logs.

## Features
- **Dashboard**: Visualize assets, open/closed tickets, and energy logs.
- **API**:
  - `GET /assets` - Fetch all assets
  - `POST /assets` - Add a new asset
  - `GET /tickets` - Fetch all tickets
  - `POST /tickets` - Create a new ticket
  - `POST /tickets/:id/close` - Close a specific ticket
  - `GET /energy-logs` - Fetch energy logs
  - `POST /energy-logs` - Add an energy log
  - `GET /dashboard` - Summary dashboard data
- **Static UI**: Premium gradient design with card-based layout.

## Setup

1. Clone the repository or download the files.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open `http://localhost:3000` in your browser.

## Folder Structure
- `data/db.json`: Persistent data storage
- `public/`: Static HTML, CSS, and JavaScript files
- `app.js`: Server and API logic

## License

MIT