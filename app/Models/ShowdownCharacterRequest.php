<?php

namespace App\Models;

use Database\Factories\ShowdownCharacterRequestFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * A character a visitor would like to see in Showdown. The owner reviews it and adds accepted ones to the
 * roster; the display name is shown with the character only when the visitor allowed it.
 */
class ShowdownCharacterRequest extends Model
{
    /** @use HasFactory<ShowdownCharacterRequestFactory> */
    use HasFactory;

    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'show_name' => 'boolean',
            'handled_at' => 'datetime',
        ];
    }

    public function scopePending(Builder $query): void
    {
        $query->whereNull('handled_at');
    }
}
