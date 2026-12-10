import unittest
from api.index import app as vercel_app
from app import app


class VagueAppTestCase(unittest.TestCase):
    def setUp(self):
        app.testing = True
        vercel_app.testing = True
        self.client = app.test_client()
        self.vercel_client = vercel_app.test_client()

    def test_home_renders_orbaical_style_and_whatsapp(self):
        res = self.client.get("/")
        self.assertEqual(res.status_code, 200)
        html = res.get_data(as_text=True)
        self.assertIn("Vaeg", html)
        self.assertIn("YOUR VISION.", html)
        self.assertIn("REAL GROWTH.", html)
        self.assertIn("vg-mark.png", html)
        self.assertIn("vaeg-logo.png", html)
        self.assertIn("918852097568", html)
        self.assertIn("https://www.instagram.com/vaeg.official?bqrl=MXVhMWx3aGdia2l5MQ%3D%3D", html)
        self.assertIn('id="hero3dCanvas"', html)
        self.assertIn('id="mid3dCanvas"', html)
        self.assertIn("Flexible pricing", html)
        self.assertIn("Our process", html)
        self.assertIn("/static/css/style.css", html)
        self.assertIn("/static/js/main.js", html)

    def test_vercel_entrypoint_serves_home_and_static(self):
        res = self.vercel_client.get("/")
        self.assertEqual(res.status_code, 200)
        css = self.vercel_client.get("/static/css/style.css")
        self.assertEqual(css.status_code, 200)
        css.close()

    def test_robots_and_sitemap(self):
        robots = self.client.get("/robots.txt")
        self.assertEqual(robots.status_code, 200)
        self.assertIn("Sitemap:", robots.get_data(as_text=True))

        sitemap = self.client.get("/sitemap.xml")
        self.assertEqual(sitemap.status_code, 200)
        self.assertIn("<urlset", sitemap.get_data(as_text=True))

    def test_health_endpoint(self):
        res = self.client.get("/health")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.get_json(), {"status": "ok"})

    def test_contact_validation_and_success(self):
        bad = self.client.post("/api/contact", json={"name": "", "contact": ""})
        self.assertEqual(bad.status_code, 400)
        self.assertFalse(bad.get_json()["ok"])

        good = self.client.post(
            "/api/contact",
            json={
                "name": "Aarav",
                "brand": "@glowstudio",
                "goal": "Growth Engine (Organic Growth)",
                "contact": "8852097568",
            },
        )
        self.assertEqual(good.status_code, 200)
        self.assertTrue(good.get_json()["ok"])


if __name__ == "__main__":
    unittest.main()
