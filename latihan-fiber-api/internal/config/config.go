package config

import (
	"os"
	"strconv"

	"github.com/joho/godotenv"
)

type Konfigurasi struct {
	NamaAplikasi string
	Port         string
	Lingkungan   string
	DbHost       string
	DbPort       string
	DbNama       string
	DbUser       string
	DbSandi      string
	JwtSecret    string
	JwtTtlMenit  int
}

func Muat() Konfigurasi {
	godotenv.Load()

	return Konfigurasi{
		NamaAplikasi: ambil("APP_NAME", "Fiber API"),
		Port:         ambil("APP_PORT", "3000"),
		Lingkungan:   ambil("APP_ENV", "local"),
		DbHost:       ambil("DB_HOST", "127.0.0.1"),
		DbPort:       ambil("DB_PORT", "3306"),
		DbNama:       ambil("DB_NAME", "pemweb2_fiber"),
		DbUser:       ambil("DB_USER", "root"),
		DbSandi:      ambil("DB_PASS", ""),
		JwtSecret:    ambil("JWT_SECRET", "rahasia-jwt-fiber-2026-ganti-dengan-random"),
		JwtTtlMenit:  ambilInt("JWT_TTL_MENIT", 120),
	}
}

func ambil(kunci string, bawaan string) string {
	nilai := os.Getenv(kunci)

	if nilai == "" {
		return bawaan
	}

	return nilai
}

func ambilInt(kunci string, bawaan int) int {
	nilai := os.Getenv(kunci)

	if nilai == "" {
		return bawaan
	}

	result, err := strconv.Atoi(nilai)
	if err != nil {
		return bawaan
	}

	return result
}
