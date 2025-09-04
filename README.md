# Simple Webhook Receiver

A simple Node.js server to receive webhook requests and log the details to the console.

## Setup

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Configuration:**
    Create a `.env` file in the root of the project and add the port configuration:
    ```
    PORT=3009
    ```

## Running the application

To start the server, run:

```bash
node index.js
```

The server will start on the port configured in the `.env` file (default: 3009). All requests sent to `http://localhost:3009/` will be logged to the terminal.
