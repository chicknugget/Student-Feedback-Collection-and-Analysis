# Student Feedback Collection and Analysis Tool

A modern, self-hosted web app to collect, store, and analyze student feedback about courses, instructors, or the site itself — powered by AI sentiment analysis and interactive analytics.

All feedback is stored securely in browser localStorage—no server database needed.

---

## 🚀 Features

- **Feedback Form**
  - Star rating (1–5) ⭐️
  - Category selection (Course, Instructor, Website, Facilities, Other)
  - Free-text comments
  - Instant VADER sentiment analysis as you type!
- **Sentiment Analysis:**  
  - Powered by Python Flask backend and VADER
  - Detect Positive, Negative, Neutral sentiment
  - Simple keyword extraction
- **Persistent localStorage:**  
  - Feedback saved under `feedbackData` key in browser storage
- **Analytics Dashboard:**  
  - Live stats: Total, average rating, sentiment count
  - Beautiful charts (Chart.js) for ratings and sentiment
  - View all feedback entries in one table

---

## 🖥️ Tech Stack

- **Frontend:** HTML, Bootstrap 5, JavaScript (ES6), Chart.js
- **Backend:** Python 3, Flask, VADER Sentiment
- **Storage:** Browser localStorage (JSON array)

---

## 📂 Project Structure

student-feedback-system/\
├── app.py\
├── requirements.txt\
├── README.md\
├── templates/\
│ ├── base.html\
│ ├── index.html\
│ └── analytics.html\
└── static/\
├── css/\
│ └── style.css\
└── js/\
└── main.js\


---

## ⚡ Quick Start

1. **Clone / Download the project**
2. **Create virtual environment (recommended)**
    ```
    python3 -m venv venv
    source venv/bin/activate              # or: venv\Scripts\activate (Windows)
    ```
3. **Install requirements**
    ```
    pip install -r requirements.txt
    ```
4. **Run local server**
    ```
    python app.py
    ```
5. **Open your browser**
    - Feedback:      [http://localhost:5000](http://localhost:5000)
    - Analytics:     [http://localhost:5000/analytics](http://localhost:5000/analytics)

---

## 📝 How to Use

- **Give feedback** on the main page. Watch live sentiment as you type!
- **See analytics:** After submitting, open Analytics page or refresh it.
- **Data is kept private** in your browser. To start fresh, clear browser localStorage.

---

## 🛠️ Troubleshooting

- Analytics stats or charts are empty?
  - Make sure you’ve submitted feedback using the same browser and that localStorage isn’t disabled.
  - Ensure your `static/js/main.js` is the updated version that checks for DOM elements before event listeners.
  - Reload the analytics page after each submission.
- See browser Console (F12) for errors.

---

## ⚙️ Customizing

- Add or change the feedback categories in the HTML templates.
- To share data server-wide, change storage from localStorage to a server database.
- Easy to add CSV/JSON export from localStorage—just a few lines in JS!

---

## 📄 License

Educational/Personal Use. No warranty provided.

---
