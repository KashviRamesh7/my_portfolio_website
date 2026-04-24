# Kashvi Ramesh Babu — Portfolio Website

## 🚀 Quick Start
```bash
pip install flask
python app.py
# Open → http://127.0.0.1:5000
```

## 📁 Structure
```
kashvi_portfolio/
├── app.py                ← Flask backend
├── requirements.txt
├── templates/index.html  ← Frontend (Jinja2)
└── static/
    ├── css/style.css
    ├── js/main.js
    └── img/photo.jpg     ← Profile photo
```

## API Endpoints
- GET  /               → Portfolio homepage
- POST /api/contact    → Submit contact form
- GET  /api/messages   → View messages
- GET  /api/status     → Health check
