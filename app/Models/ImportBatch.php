<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ImportBatch extends Model
{
    use HasFactory;

    protected $fillable = [
        'import_type',
        'mode',
        'file_name',
        'total_rows',
        'valid_rows',
        'error_rows',
        'row_errors',
        'preview_summary',
        'status',
        'created_by',
        'approved_by',
    ];

    protected function casts(): array
    {
        return [
            'row_errors' => 'array',
            'preview_summary' => 'array',
        ];
    }
}
