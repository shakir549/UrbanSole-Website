# Troubleshooting Guide - Backend Not Running

## Common Issues and Solutions

### 1. Dependencies Not Installed

**Problem:** `Cannot find module 'express'` or similar errors

**Solution:**
```bash
npm install
```

---

### 2. MongoDB Not Running

**Problem:** `MongoServerError: connect ECONNREFUSED` or connection timeout

**Solutions:**

#### Option A: Install and Run Local MongoDB
1. Download MongoDB from: https://www.mongodb.com/try/download/community
2. Install MongoDB
3. Start MongoDB service:
   - **Windows:** MongoDB should start automatically as a service
   - **Mac/Linux:** Run `mongod` in terminal
4. Verify it's running: Check if you can connect

#### Option B: Use MongoDB Atlas (Cloud - FREE)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a free cluster
4. Get your connection string
5. Create a `.env` file in your project root:
   ```
   PORT=5000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/urbansole?retryWrites=true&w=majority
   ```
   Replace `username` and `password` with your Atlas credentials

---

### 3. Port Already in Use

**Problem:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solutions:**
- Change the port in `.env` file: `PORT=3000`
- Or kill the process using port 5000:
  - **Windows:** `netstat -ano | findstr :5000` then `taskkill /PID <PID> /F`
  - **Mac/Linux:** `lsof -ti:5000 | xargs kill`

---

### 4. Missing .env File

**Problem:** Server runs but can't connect to database

**Solution:**
Create a `.env` file in the project root with:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/urbansole
```

---

### 5. Node.js Version Too Old

**Problem:** Various compatibility errors

**Solution:**
- Check Node version: `node --version` (should be v14 or higher)
- Update Node.js from: https://nodejs.org/

---

## Step-by-Step Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Create .env File
Create a file named `.env` in the project root:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/urbansole
```

### 3. Start MongoDB
- **Local:** Make sure MongoDB is running
- **Atlas:** Update MONGODB_URI in .env with your connection string

### 4. Start the Server
```bash
# Development mode (auto-reload)
npm run dev

# Or production mode
npm start
```

### 5. Test the Server
Open in browser: http://localhost:5000/api/health

---

## Quick Test Commands

### Test if server is running:
```bash
curl http://localhost:5000/api/health
```

### Test if MongoDB is accessible:
```bash
# If MongoDB is installed locally
mongosh
# Or
mongo
```

---

## Still Having Issues?

1. Check the error message in the terminal
2. Make sure you're in the correct directory
3. Verify all files are present:
   - server.js
   - package.json
   - models/Product.js
   - routes/productRoutes.js
4. Check Node.js version: `node --version`
5. Check npm version: `npm --version`

---

## Alternative: Run Without MongoDB (For Testing)

If you just want to test the server without MongoDB, you can temporarily comment out the MongoDB connection in `server.js` and test the health endpoint.

