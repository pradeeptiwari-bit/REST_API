# Database Setup Guide

This project uses **MongoDB** with **Mongoose** as the object data modeling (ODM) layer. Follow either the local or cloud setup below.

## 1. Install dependencies

```bash
npm install
```

## 2. Configure environment variables

Copy the example environment file and fill in your own values:

```bash
cp .env.example .env
```

`.env` requires the following variables:

| Variable    | Description                                             | Example                                             |
|-------------|-----------------------------------------------------------|------------------------------------------------------|
| `PORT`      | Port the Express server listens on                        | `5000`                                                |
| `NODE_ENV`  | Runtime environment                                        | `development`                                         |
| `MONGO_URI` | Full MongoDB connection string (local or Atlas)            | see options below                                     |

## 3. Option A — Local MongoDB instance

1. Install MongoDB Community Edition for your OS from the official download center.
2. Start the local MongoDB service:
   ```bash
   mongod --dbpath /path/to/your/data/directory
   ```
3. Set `MONGO_URI` in `.env`:
   ```
   MONGO_URI=mongodb://127.0.0.1:27017/todo-app
   ```

## 4. Option B — MongoDB Atlas (cloud, recommended for grading/demo)

1. Create a free cluster at https://www.mongodb.com/cloud/atlas.
2. Under **Database Access**, create a database user with a username and password.
3. Under **Network Access**, add your current IP address (or `0.0.0.0/0` for testing only).
4. Under **Database > Connect > Drivers**, copy the connection string and set it in `.env`:
   ```
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/todo-app?retryWrites=true&w=majority
   ```
   Replace `<username>` and `<password>` with the credentials created in step 2.

## 5. Run the server

```bash
# Production
npm start

# Development (auto-restart on file changes)
npm run dev
```

If the connection succeeds, the terminal will print:

```
MongoDB connected: <your-cluster-host>
Server running in development mode on port 5000
```

## 6. Verify the API is live

```bash
curl http://localhost:5000/
# {"success":true,"message":"To-Do List API is running"}
```

## 7. Import the Postman collection

Open Postman → **Import** → select `postman_collection.json` from the project root. Update the `baseUrl` and `taskId` collection variables to match your running server and a real task `_id` returned from a Create Task request.
