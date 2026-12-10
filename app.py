"""Vague — Social Media & Business Growth Studio (Python + Flask)

Run locally:
    pip install -r requirements.txt
    python app.py
Then open http://localhost:8000 in your browser.

Railway deployment:
    Procfile or start command = python app.py
"""

import os
from datetime import datetime, timezone
from flask import Flask, Response, jsonify, render_template, request

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
app = Flask(
    __name__,
    template_folder=os.path.join(BASE_DIR, "templates"),
    static_folder=os.path.join(BASE_DIR, "static"),
)

# Apna domain yahan likho (sitemap aur OpenGraph ke liye)
SITE_URL = os.environ.get("SITE_URL", "https://vague.online").rstrip("/")

# Agency configuration — apni details yahan update karo
AGENCY_CONFIG = {
    "name": "Vaeg",
    "wordmark": "Vaeg",
    "tagline": "Digital Growth Agency",
    "whatsapp_number": "918852097568",  # Country code ke saath, + ke bina
    "whatsapp_display": "+91 88520 97568",
    "whatsapp_prefill": "Hi Vaeg, I want to grow my business on social media.",
    "instagram_handle": "@vaeg.official",
    "instagram_url": "https://www.instagram.com/vaeg.official?bqrl=MXVhMWx3aGdia2l5MQ%3D%3D",
    "email": "vaegsma@gmail.com",
    "location": "Remote · Partnering with Growth-Focused Businesses",
}

HERO_CAPABILITIES = [
    {"num": "01", "label": "Reels & Video Production", "badge": None},
    {"num": "02", "label": "Page & Funnel Management", "badge": None},
    {"num": "03", "label": "Organic & Paid Growth", "badge": None},
    {"num": "04", "label": "Brand Grid Architecture", "badge": None},
    {"num": "05", "label": "AI DM & Lead Automation", "badge": "Coming soon"},
]

NUMBERS = [
    {
        "value": "40+",
        "target": 40,
        "suffix": "+",
        "title": "Brands scaled",
        "desc": "Helping ambitious businesses turn quiet feeds into inbound channels.",
    },
    {
        "value": "12M+",
        "target": 12,
        "suffix": "M+",
        "title": "Organic views",
        "desc": "Short-form reels engineered to capture real buyer attention.",
    },
    {
        "value": "3.4x",
        "target": 3.4,
        "suffix": "x",
        "title": "Avg. lead lift",
        "desc": "We build long-term partnerships anchored in measurable ROI.",
    },
    {
        "value": "48h",
        "target": 48,
        "suffix": "h",
        "title": "Sprint turnaround",
        "desc": "Fast, structured creative production built for modern teams.",
    },
]

# Har card mein real project daalo: client, tags, problem/work/result summary
CASE_STUDIES = [
    {
        "client": "Client Name 1",
        "category": "D2C Skincare",
        "summary": "Rebuilt profile positioning, launched 3x weekly founder & product reels, and installed a WhatsApp consultation funnel that drove +310% store visits in 60 days.",
        "metric": "+310%",
        "metric_label": "Store Visits",
        "tags": ["REELS & GROWTH", "FUNNELS"],
        "accent": "#7c3aed",
        "preview_title": "42K+ Organic Reach",
        "preview_sub": "3x Weekly Reels · Bio-to-WhatsApp",
    },
    {
        "client": "Client Name 2",
        "category": "Hospitality & Cafe",
        "summary": "Introduced a cohesive editorial grid, local creator collaborations, and weekend offer story sequences — driving 4.8x reel shares and steady table bookings.",
        "metric": "4.8x",
        "metric_label": "Reel Shares",
        "tags": ["PAGE MANAGEMENT", "CREATORS"],
        "accent": "#0b0812",
        "preview_title": "Weekend Footfall Engine",
        "preview_sub": "Editorial Grid · Creator Collabs",
    },
    {
        "client": "Client Name 3",
        "category": "Retail & Apparel",
        "summary": "Paired conversion-focused lookbook carousels with retargeted Meta catalog ads and quick-reply DM scripts to achieve a 2.6x lift in WhatsApp orders.",
        "metric": "2.6x",
        "metric_label": "Inbound Orders",
        "tags": ["PAID ADS", "CONVERSION"],
        "accent": "#171026",
        "preview_title": "Direct DM Checkout",
        "preview_sub": "Lookbook Carousels · Meta Retargeting",
    },
    {
        "client": "Client Name 4",
        "category": "B2B & Studio",
        "summary": "Positioned the founder as an authority through punchy 45-second breakdown reels and case-study carousels, turning profile traffic into booked discovery calls.",
        "metric": "+61%",
        "metric_label": "Booked Calls",
        "tags": ["AUTHORITY", "STRATEGY"],
        "accent": "#22183a",
        "preview_title": "Founder Authority Funnel",
        "preview_sub": "Weekly Breakdowns · Lead Capture",
    },
]

SERVICES = [
    {
        "num": "01",
        "title": "Reels & Production",
        "sidebar_label": "Reels & Production",
        "desc": "We craft high-retention short-form reels, motion graphics, and editorial carousels designed to elevate your brand, attract buyers, and drive business growth.",
        "highlights": ["Hook-first scripting & 48h motion editing", "Product & founder storytelling reels", "Scroll-stopping carousel templates"],
    },
    {
        "num": "02",
        "title": "Page & Funnel Ops",
        "sidebar_label": "Page & Funnel Ops",
        "desc": "Consistent publishing, bio-to-WhatsApp conversion architecture, and active DM community care so every profile visit turns into a qualified conversation.",
        "highlights": ["Monthly content calendar & scheduling", "Bio, highlights & WhatsApp routing", "DM lead qualification workflows"],
    },
    {
        "num": "03",
        "title": "Organic & Paid Growth",
        "sidebar_label": "Organic & Paid Growth",
        "desc": "Search-ready social SEO, creator seeding, and lean Meta ad funnels that amplify your highest-performing creatives into predictable sales.",
        "highlights": ["Targeted Meta lead & retargeting ads", "Local & niche creator collaborations", "Monthly ROI & conversion reporting"],
    },
    {
        "num": "04",
        "title": "Brand Grid Systems",
        "sidebar_label": "Brand Grid Systems",
        "desc": "Move past inconsistent posting with an unmistakable visual identity, campaign launch kits, and reusable design systems built to scale.",
        "highlights": ["Cohesive grid & art direction", "Seasonal & product launch kits", "Reusable Canva/Figma brand assets"],
    },
]

PRICING_MODES = {
    "organic": {
        "label": "Organic Growth",
        "plans": [
            {
                "name": "Foundation",
                "badge": None,
                "price": "₹19,999",
                "strike": None,
                "unit": "/month",
                "desc": "A sharp, consistent social presence to establish brand trust and attract local or niche buyers.",
                "cta": "Choose this plan",
                "featured": False,
                "features": [
                    "Profile, bio & highlight funnel overhaul",
                    "8 short-form reels + 4 carousels / month",
                    "Story sequences & conversion captions",
                    "Monthly performance snapshot",
                ],
            },
            {
                "name": "Growth Engine",
                "badge": "Most popular",
                "price": "₹39,999",
                "strike": "₹49,999",
                "unit": "/month",
                "desc": "Full-service content production, daily page operations, and lead funnels built to scale business revenue.",
                "cta": "Choose this plan",
                "featured": True,
                "features": [
                    "14 high-retention reels + 8 carousels / month",
                    "End-to-end publishing & DM lead routing",
                    "WhatsApp & bio conversion optimization",
                    "Bi-weekly strategy sync & KPI tracking",
                ],
            },
            {
                "name": "Scale Partner",
                "badge": "Premium",
                "price": "₹74,999",
                "strike": None,
                "unit": "/month",
                "desc": "High-volume creative sprints, creator seeding, and dedicated art direction for fast-moving brands.",
                "cta": "Talk to sales",
                "featured": False,
                "features": [
                    "20+ multi-format reels & launch campaigns",
                    "Creator & micro-influencer coordination",
                    "Custom visual system & motion templates",
                    "Priority WhatsApp pod & weekly reviews",
                ],
            },
        ],
    },
    "full": {
        "label": "Full-Funnel + Ads",
        "plans": [
            {
                "name": "Launch + Ads",
                "badge": None,
                "price": "₹34,999",
                "strike": None,
                "unit": "/month",
                "desc": "Combine crisp organic reels with targeted Meta lead generation to capture immediate demand.",
                "cta": "Choose this plan",
                "featured": False,
                "features": [
                    "Everything in Foundation organic plan",
                    "Meta ad account & pixel funnel setup",
                    "4 conversion ad creatives / month",
                    "Weekly ad spend & CPL optimization",
                ],
            },
            {
                "name": "Revenue Engine",
                "badge": "Most popular",
                "price": "₹64,999",
                "strike": "₹82,000",
                "unit": "/month",
                "desc": "Our flagship business growth system pairing studio-grade reels with full-funnel Meta retargeting.",
                "cta": "Choose this plan",
                "featured": True,
                "features": [
                    "Everything in Growth Engine organic plan",
                    "Full-funnel Meta acquisition & retargeting",
                    "8 A/B tested video & static ad variants",
                    "Live ROAS, lead & WhatsApp attribution",
                ],
            },
            {
                "name": "Enterprise",
                "badge": "Premium",
                "price": "Custom",
                "strike": None,
                "unit": "/retainer",
                "desc": "Tailored multi-brand or multi-location growth architecture built around your revenue targets.",
                "cta": "Talk to sales",
                "featured": False,
                "features": [
                    "Everything in Scale Partner + Paid Ads",
                    "Multi-channel creative & landing pages",
                    "Dedicated creative director & media buyer",
                    "Custom executive reporting & CRM sync",
                ],
            },
        ],
    },
}

PROCESS_STEPS = [
    {
        "step": "01",
        "title": "Discovery & Funnel Audit",
        "desc": "We dive into your business model, margins, ideal customers, and current page leaks to map a 90-day growth strategy.",
    },
    {
        "step": "02",
        "title": "Creative Direction & Scripting",
        "desc": "We lock your visual grid system, craft hook-first reel scripts, and align every offer with buyer psychology.",
    },
    {
        "step": "03",
        "title": "Production & Publishing",
        "desc": "Reels, carousels, and story sequences are edited in 48-hour sprints, approved easily on WhatsApp, and published consistently.",
    },
    {
        "step": "04",
        "title": "Analytics & Paid Scale",
        "desc": "We track inquiries, double down on winning formats, and amplify top-converting reels with targeted Meta campaigns.",
    },
]

SUCCESS_STORIES = [
    {
        "name": "Founder Name 1",
        "role": "D2C Skincare Brand",
        "metric": "+310%",
        "metric_label": "Profile-to-store visits",
        "secondary": "+61%",
        "secondary_label": "WhatsApp conversion",
        "quote": "Add a real client review here — how Vaeg turned our Instagram into our most reliable inbound customer channel.",
    },
    {
        "name": "Founder Name 2",
        "role": "Specialty Cafe & Roastery",
        "metric": "4.8x",
        "metric_label": "Average reel shares",
        "secondary": "+44%",
        "secondary_label": "Weekend bookings",
        "quote": "Add another real review here — sharp creative direction, on-time reels, and measurable weekend footfall lift.",
    },
    {
        "name": "Founder Name 3",
        "role": "Boutique Apparel Studio",
        "metric": "2.6x",
        "metric_label": "Qualified DM orders",
        "secondary": "+52%",
        "secondary_label": "Repeat buyer rate",
        "quote": "Add a third client review here — clear commercial focus without the typical agency fluff.",
    },
]

FAQS = [
    {
        "q": "How does Vaeg connect social media to real business revenue?",
        "a": "We don't optimize for empty views. Every content pillar, reel hook, bio link, and DM call-to-action is designed to move prospects toward a WhatsApp inquiry, booking, or checkout.",
    },
    {
        "q": "How fast can we launch after onboarding?",
        "a": "Within 5–7 days. We start with a focused discovery & funnel audit, lock your visual direction and offer angles, and deliver your first content batch inside week one.",
    },
    {
        "q": "Do our team members have to film everything themselves?",
        "a": "Not at all. Your team can record simple 10-second phone clips using our shot prompts, or we handle remote creator sourcing, product motion graphics, and editing end-to-end.",
    },
    {
        "q": "Are there long-term lock-in contracts?",
        "a": "No. We operate on straightforward monthly retainers built around measurable output and business ROI — not fine print.",
    },
    {
        "q": "Can you manage both organic content and Meta paid ads?",
        "a": "Yes. Organic builds trust and proof; paid Meta campaigns scale your winning creatives directly to high-intent buyers.",
    },
]


@app.route("/")
def home():
    return render_template(
        "index.html",
        site_url=SITE_URL,
        agency=AGENCY_CONFIG,
        hero_capabilities=HERO_CAPABILITIES,
        numbers=NUMBERS,
        case_studies=CASE_STUDIES,
        services=SERVICES,
        pricing_modes=PRICING_MODES,
        process_steps=PROCESS_STEPS,
        success_stories=SUCCESS_STORIES,
        faqs=FAQS,
    )


@app.route("/api/contact", methods=["POST"])
def contact_submit():
    """Lightweight endpoint for the inline project brief & newsletter form."""
    data = request.get_json(silent=True) or request.form.to_dict()
    name = (data.get("name") or "").strip()
    brand = (data.get("brand") or "").strip()
    goal = (data.get("goal") or "").strip()
    contact = (data.get("contact") or "").strip()

    if not name or not contact:
        return jsonify({"ok": False, "error": "Please enter your name and WhatsApp or email."}), 400

    app.logger.info(
        "New inquiry [%s] name=%s brand=%s goal=%s contact=%s",
        datetime.now(timezone.utc).isoformat(),
        name,
        brand,
        goal,
        contact,
    )
    return jsonify({
        "ok": True,
        "message": f"Thanks {name}! Your brief is ready — click WhatsApp below for an immediate strategy reply.",
    })


@app.route("/health")
def health():
    return jsonify({"status": "ok"}), 200


@app.route("/robots.txt")
def robots():
    text = f"User-agent: *\nAllow: /\nSitemap: {SITE_URL}/sitemap.xml\n"
    return Response(text, mimetype="text/plain")


@app.route("/sitemap.xml")
def sitemap():
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f"  <url><loc>{SITE_URL}/</loc></url>\n"
        "</urlset>\n"
    )
    return Response(xml, mimetype="application/xml")


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    app.run(host="0.0.0.0", port=port)
