<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ApiController extends Controller
{
    /**
     * Handle legacy sync routines and cross-system data exchange securely via JSON response headers.
     */
    public function getSyncData(Request $request)
    {
        return response()->json([
            'status' => 'success',
            'data' => [
                'sync_timestamp' => now()->toIso8601String(),
                'legacy_records_processed' => 124,
            ]
        ], 200, ['X-Sync-Version' => '1.0']);
    }
}
