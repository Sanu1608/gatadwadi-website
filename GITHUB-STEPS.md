# Step-by-Step: Save Gatadwadi Website on GitHub

Follow these steps in order.

---

## Part 1: Install Git (if you don't have it)

1. Go to: **https://git-scm.com/download/win**
2. Download **"64-bit Git for Windows Setup"**
3. Run the installer → keep default options → click **Next** until **Finish**
4. Close and reopen PowerShell (or Cursor) so Git is available

To check: open PowerShell and type:
```bash
git --version
```
If you see a version number (e.g. `git version 2.43.0`), Git is installed.

---

## Part 2: Create a GitHub Account & Repository

### Step 1: Sign up / Log in to GitHub
1. Open browser → go to **https://github.com**
2. Click **Sign up** (new user) or **Sign in** (existing user)
3. Complete sign up / log in

### Step 2: Create a new repository
1. Click the **+** icon (top right) → **New repository**
2. **Repository name:** type `gatadwadi-website` (or any name you like)
3. **Description (optional):** e.g. `Gatadwadi Grampanchayat - Gharpatti, Panipatti, Complaint Box`
4. Choose **Public**
5. **Do NOT** check "Add a README file" or "Add .gitignore"
6. Click **Create repository**

### Step 3: Copy your repo URL
- On the new page you'll see a URL like:  
  `https://github.com/YOUR_USERNAME/gatadwadi-website.git`
- Copy this URL (you'll use it in Part 3). Replace `YOUR_USERNAME` with your actual GitHub username.

---

## Part 3: Push Your Project to GitHub

Open **PowerShell** (or Terminal in Cursor) and run these commands **one by one**.

### Step 1: Go to your project folder
```bash
cd "c:\Users\patil\OneDrive\Desktop\gatadvadi-website"
```

### Step 2: Initialize Git
```bash
git init
```
You should see: `Initialized empty Git repository...`

### Step 3: Add all files
```bash
git add .
```

### Step 4: Save (commit) with a message
```bash
git commit -m "Initial Gatadwadi village portal"
```

### Step 5: Name the main branch
```bash
git branch -M main
```

### Step 6: Connect to your GitHub repo
Replace `YOUR_USERNAME` and `gatadwadi-website` if you used a different name:
```bash
git remote add origin https://github.com/YOUR_USERNAME/gatadwadi-website.git
```

### Step 7: Push to GitHub
```bash
git push -u origin main
```
- If asked to log in: use your **GitHub username** and a **Personal Access Token** (not your password)
- To create a token: GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Generate new token** → copy and paste when Git asks for password

---

## Part 4: After Pushing – Your Link

- **Code link (for viewing / cloning):**  
  `https://github.com/YOUR_USERNAME/gatadwadi-website`
- You can share this link so others can see or download the code.

---

## Part 5 (Optional): Get a Live Website Link

To get a link that **opens your website in the browser** (like `https://gatadwadi.onrender.com`):

1. Go to **https://render.com** → Sign up (free) with GitHub
2. Click **New** → **Web Service**
3. Connect your GitHub account and select the repo **gatadwadi-website**
4. Settings:
   - **Name:** gatadwadi-website (or any name)
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Click **Create Web Service**
6. Wait a few minutes. Render will give you a URL like:  
   `https://gatadwadi-website-xxxx.onrender.com`  
   That is your **live website link**.

---

## Quick Summary

| Step | What to do |
|------|-------------|
| 1 | Install Git from git-scm.com |
| 2 | Create GitHub account → New repository (e.g. gatadwadi-website) |
| 3 | In PowerShell: `cd` to project → `git init` → `git add .` → `git commit -m "Initial..."` → `git remote add origin YOUR_REPO_URL` → `git push -u origin main` |
| 4 | Share repo link: `https://github.com/YOUR_USERNAME/gatadwadi-website` |
| 5 | (Optional) Deploy on Render to get a live website link |

If any step fails, copy the error message and ask for help—mention which step number you are on.
