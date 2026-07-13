<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Chef extends Model
{
    protected $fillable = ['name', 'role', 'image', 'socials'];

    protected $casts = [
        'socials' => 'array',
    ];
}
