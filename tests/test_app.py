import os
import tempfile
import unittest
from pathlib import Path

from fastapi.testclient import TestClient

_tmpdir = tempfile.TemporaryDirectory()
os.environ["DATABASE_PATH"] = str(Path(_tmpdir.name) / "test_concessionaria.db")
os.environ.pop("ADMIN_TOKEN", None)

import app as backend  # noqa: E402


class ConcessionariaApiTests(unittest.TestCase):
    def setUp(self):
        os.environ.pop("ADMIN_TOKEN", None)
        backend.init_db()
        self.client = TestClient(backend.app)

    def test_financing_simulation_price(self):
        resp = self.client.post(
            "/api/financing/simulate",
            json={"price": 100000, "down_payment": 20000, "months": 48, "monthly_rate": 1.5},
        )
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertEqual(data["financed"], 80000)
        self.assertAlmostEqual(data["installment"], 2350.0, delta=0.5)

    def test_validation_rejects_invalid_date_time_and_color_hex(self):
        resp_td_date = self.client.post(
            "/api/test-drives",
            json={"vehicle_id": 1, "name": "Ana Silva", "phone": "11999998888", "date": "abcdefghij", "time": "10:00"},
        )
        self.assertEqual(resp_td_date.status_code, 422)

        resp_td_time = self.client.post(
            "/api/test-drives",
            json={"vehicle_id": 1, "name": "Ana Silva", "phone": "11999998888", "date": "2027-01-10", "time": "99:99"},
        )
        self.assertEqual(resp_td_time.status_code, 422)

        resp_hex = self.client.post(
            "/api/vehicles",
            json={
                "brand": "Test",
                "model": "Car",
                "year": 2024,
                "price": 50000,
                "fuel": "Flex",
                "transmission": "Manual",
                "color": "Preto",
                "color_hex": "red; background:url(evil)",
                "category": "Hatch",
            },
        )
        self.assertEqual(resp_hex.status_code, 422)

    def test_deleted_vehicle_not_resurrected_by_init_db(self):
        before = self.client.get("/api/vehicles").json()["total"]
        target_id = self.client.get("/api/vehicles").json()["vehicles"][0]["id"]
        del_resp = self.client.delete(f"/api/vehicles/{target_id}")
        self.assertEqual(del_resp.status_code, 200)
        backend.init_db()
        after = self.client.get("/api/vehicles").json()["total"]
        self.assertEqual(after, before - 1)

    def test_admin_token_protects_admin_endpoints_when_configured(self):
        os.environ["ADMIN_TOKEN"] = "segredo-teste-123"
        try:
            self.assertEqual(self.client.get("/api/leads").status_code, 401)
            self.assertEqual(self.client.get("/api/test-drives").status_code, 401)
            self.assertEqual(self.client.delete("/api/vehicles/99999").status_code, 401)
            self.assertEqual(
                self.client.get("/api/leads", headers={"X-Admin-Token": "errado"}).status_code,
                401,
            )
            self.assertEqual(
                self.client.get("/api/leads", headers={"X-Admin-Token": "segredo-teste-123"}).status_code,
                200,
            )
            self.assertEqual(
                self.client.get(
                    "/api/test-drives",
                    headers={"Authorization": "Bearer segredo-teste-123"},
                ).status_code,
                200,
            )
        finally:
            os.environ.pop("ADMIN_TOKEN", None)

    def test_path_traversal_does_not_leak_app_py(self):
        orig_dist = backend.FRONTEND_DIST
        with tempfile.TemporaryDirectory() as fake_dist:
            dist_path = Path(fake_dist)
            (dist_path / "index.html").write_text("<html>ok</html>", encoding="utf-8")
            backend.FRONTEND_DIST = dist_path
            try:
                dist_root = dist_path.resolve()
                candidate = (dist_root / "../../app.py").resolve()
                self.assertFalse(candidate.is_relative_to(dist_root))
            finally:
                backend.FRONTEND_DIST = orig_dist

        resp = self.client.get("/%2e%2e/%2e%2e/app.py")
        self.assertNotIn("SEED_VEHICLES", resp.text)

    def test_security_headers_present(self):
        resp = self.client.get("/api/health")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.headers.get("x-content-type-options"), "nosniff")
        self.assertEqual(resp.headers.get("x-frame-options"), "SAMEORIGIN")


if __name__ == "__main__":
    unittest.main()
