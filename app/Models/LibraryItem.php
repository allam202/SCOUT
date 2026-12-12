<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LibraryItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'title_ar',
        'description_ar',
        'category',
        'content_type',
        'source',
        'author_org',
        'version',
        'age_stage_id',
        'educational_aspect_id',
        'tags',
        'file_path',
        'external_url',
        'visibility_scope',
        'status',
        'approved_by',
        'approved_at',
    ];

    protected function casts(): array
    {
        return [
            'tags' => 'array',
            'approved_at' => 'datetime',
        ];
    }
}
