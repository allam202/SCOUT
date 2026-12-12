<?php

use App\Services\SetupAndTemplatesService;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('the application returns a successful response', function (): void {
    app(SetupAndTemplatesService::class)->initializeSystem([
        'super_admin_name' => 'Admin',
        'super_admin_email' => 'admin@ummah.test',
        'super_admin_password' => 'StrongPass123!',
        'operating_profile' => 'full_suite',
    ]);

    $response = $this->get('/');

    $response->assertStatus(200);
});
