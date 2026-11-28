package router

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gofiber/fiber/v3"
)

func buatTestApp() *fiber.App {
	app := fiber.New()
	Daftarkan(app)
	return app
}

func TestStatusAPI(t *testing.T) {
	app := buatTestApp()

	req := httptest.NewRequest(http.MethodGet, "/api/status", nil)

	resp, err := app.Test(req)
	if err != nil {
		t.Fatalf("Gagal menjalankan request: %v", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		t.Fatalf("Status seharusnya 200, dapat %d", resp.StatusCode)
	}

	var hasil map[string]interface{}

	if err := json.NewDecoder(resp.Body).Decode(&hasil); err != nil {
		t.Fatalf("Gagal membaca response JSON: %v", err)
	}

	if hasil["sukses"] != true {
		t.Errorf("Response sukses seharusnya true")
	}

	if hasil["pesan"] != "API Fiber aktif" {
		t.Errorf("Pesan response tidak sesuai")
	}
}

func TestMahasiswaMemerlukanAutentikasi(t *testing.T) {
	app := buatTestApp()

	req := httptest.NewRequest(http.MethodGet, "/api/mahasiswa/", nil)

	resp, err := app.Test(req)
	if err != nil {
		t.Fatalf("Gagal menjalankan request: %v", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusUnauthorized {
		t.Errorf("Status seharusnya 401, dapat %d", resp.StatusCode)
	}
}

func TestDetailMahasiswaMemerlukanAutentikasi(t *testing.T) {
	app := buatTestApp()

	req := httptest.NewRequest(http.MethodGet, "/api/mahasiswa/1", nil)

	resp, err := app.Test(req)
	if err != nil {
		t.Fatalf("Gagal menjalankan request: %v", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusUnauthorized {
		t.Errorf("Status seharusnya 401, dapat %d", resp.StatusCode)
	}
}