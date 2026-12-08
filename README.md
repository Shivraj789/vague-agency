# Vague — Social Media Agency Website (Python + Flask)

A studio-grade social media agency website built with Python and Flask, inspired by modern orbital dark-studio aesthetics (`orbaical.com`).

## Run Locally

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

Open `http://localhost:8000` in your browser.

## Customize Before Deploying

Edit `app.py`:
- `SITE_URL`: set your live domain (e.g. `https://vague.online`) for `sitemap.xml` and `robots.txt`
- `AGENCY_CONFIG`: update `whatsapp_number` (with country code, without `+`), `instagram_handle`, `instagram_url`, and `email`
- `CASE_STUDIES`, `REVIEWS`, `SERVICES`, `STATS`, `FAQS`: replace placeholders with real client numbers and testimonials

## Deploy to Railway

`Procfile` is included:

```
web: gunicorn app:app --bind 0.0.0.0:$PORT
```

Or use start command `python app.py`.
