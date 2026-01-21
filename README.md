# 📧 CS50 Mail – Email Client

A single-page email client built as part of **CS50’s Web Programming with Python and JavaScript**.  
This project demonstrates front-end and back-end integration using **Django** and **JavaScript**, with dynamic UI updates and RESTful API communication.

---

## 🚀 Project Overview

CS50 Mail is a web-based email client that allows users to:

- Register and log in securely
- Send and receive emails
- View mailboxes (Inbox, Sent, Archive)
- Archive and unarchive emails
- Read individual emails
- Reply to emails
- Mark emails as read/unread

The application behaves like a **single-page application (SPA)**, dynamically updating content without full page reloads.

---

## 🛠️ Technologies Used

### Backend
- Python
- Django
- SQLite (default database)

### Frontend
- JavaScript (Vanilla JS)
- HTML5
- CSS3
- Bootstrap

---

## 📂 Project Structure

mail/
│
├── mail/
│ ├── static/mail/
│ │ ├── inbox.js
│ │ └── styles.css
│ ├── templates/mail/
│ │ └── inbox.html
│ ├── views.py
│ ├── models.py
│ ├── urls.py
│
├── manage.py
├── db.sqlite3
└── README.md


---

## ✨ Features

- User authentication (login & registration)
- Inbox, Sent, and Archive mailboxes
- Compose and send emails
- Reply to emails
- Archive and unarchive functionality
- Read/unread email state tracking
- Asynchronous content loading using the `fetch()` API

---

## ⚙️ How to Run Locally

### 1️⃣ Clone the repository
```bash
git clone https://github.com/seifedinhayredin/CS50_mail.git
cd CS50_mail
