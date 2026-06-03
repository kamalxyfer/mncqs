# Clarivate Assessment Prep — Kamal
IP Renewals Associate · Aptitude & English Practice

## 📁 Files
```
├── index.html       ← Main website (open this in browser)
├── server.js        ← Node.js backend (serves rotating questions via API)
├── questions.json   ← All questions data (add more questions here!)
└── README.md
```

## 🚀 How to Run Locally

### Step 1 — Install Node.js
Download from https://nodejs.org (LTS version)

### Step 2 — Start Server
```bash
node server.js
```
You'll see:
```
✅ Server running at http://localhost:3000
```

### Step 3 — Open Website
Open your browser and go to:
```
http://localhost:3000
```

---

## 🌐 API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/questions?section=aptitude&count=10` | Get 10 aptitude questions (shuffled) |
| `GET /api/questions?section=english&count=10`  | Get 10 english questions (shuffled)  |
| `GET /api/questions?section=all&count=20`      | Get 20 mixed questions (shuffled)    |
| `GET /api/sections`                             | List all sections with counts        |

---

## ➕ Adding More Questions

Open `questions.json` and add to the `aptitude` or `english` array:

```json
{
  "id": 16,
  "question": "Your question here?",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "answer": 0,
  "explanation": "Explanation of why Option A is correct.",
  "tag": "Category"
}
```
- `answer` = index of correct option (0=A, 1=B, 2=C, 3=D)
- `tag` = category label shown on card

---

## 📌 GitHub Pages (Static Only)
If you want to host on GitHub Pages **without a server**:
- The website has a built-in fallback — it works offline too!
- Just upload `index.html` to GitHub Pages
- Questions will rotate using the embedded fallback set

---

## 💪 Best of luck Kamal — You've got this!
