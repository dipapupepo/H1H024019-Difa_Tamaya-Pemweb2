<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Mahasiswa;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class MahasiswaApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_api_mahasiswa_memerlukan_autentikasi(): void
    {
        $response = $this->getJson('/api/mahasiswa');

        $response->assertUnauthorized();
    }

    public function test_api_mahasiswa_dapat_diakses_pengguna_terautentikasi(): void
    {
        $user = User::factory()->create();

        Sanctum::actingAs($user);

        $response = $this->getJson('/api/mahasiswa');

        $response->assertOk();
    }

    public function test_api_detail_mahasiswa_mengembalikan_not_found_jika_data_tidak_ada(): void
    {
        $user = User::factory()->create();

        Sanctum::actingAs($user);

        $response = $this->getJson('/api/mahasiswa/99999');

        $response->assertNotFound();
    }

    public function test_api_program_studi_dapat_diakses(): void
    {
        $response = $this->getJson('/api/program-studi');

        $response->assertOk();
    }
}