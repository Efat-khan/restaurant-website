<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Dish extends Model
{
    protected $fillable = [
        'category_id', 'name', 'slug', 'description', 'price', 'rating', 'image', 'is_popular',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'rating' => 'integer',
        'is_popular' => 'boolean',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }
}
