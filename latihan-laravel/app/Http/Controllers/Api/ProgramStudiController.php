<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ProgramStudi;
use Illuminate\Http\JsonResponse;

class ProgramStudiController extends Controller
{
    public function index(): JsonResponse
    {
        $programStudi = ProgramStudi::query()
            ->orderBy('nama')
            ->get(['id', 'kode', 'nama', 'jenjang']);

        return response()->json([
            'sukses' => true,
            'data' => $programStudi,
        ]);
    }
}
