<?php

namespace App\Models;

use Database\Factories\ShowdownMatchFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

/**
 * A fight or argument between two characters. The outcome is rolled when the match starts;
 * the assistant writes the story afterwards.
 *
 * Visibility: anyone with the code can watch a told match. It appears in the public list only once
 * the owner has published it, and counts on the scoreboard when published or when both fighters
 * come from the built-in roster.
 */
class ShowdownMatch extends Model
{
    /** @use HasFactory<ShowdownMatchFactory> */
    use HasFactory;

    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'fighters' => 'array',
            'script' => 'array',
            'story' => 'array',
            'from_roster' => 'boolean',
            'interactive' => 'boolean',
            'told_at' => 'datetime',
            'published_at' => 'datetime',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (self $match) {
            $match->code ??= Str::lower(Str::random(12));
        });
    }

    public function scopeTold(Builder $query): void
    {
        $query->whereNotNull('told_at');
    }

    public function scopePublished(Builder $query): void
    {
        $query->told()->whereNotNull('published_at');
    }

    public function scopeRanked(Builder $query): void
    {
        $query->told()->where(fn (Builder $q) => $q->where('from_roster', true)->orWhereNotNull('published_at'));
    }

    public function url(): string
    {
        $prefix = in_array($this->language, ['fr', 'es', 'pt'], true) ? '/'.$this->language : '';

        return url($prefix.'/showdown/match/'.$this->code);
    }

    /** Everything the arena needs to play the match, in the MCP app and on the site. */
    public function replay(): array
    {
        return [
            'code' => $this->code,
            'mode' => $this->mode,
            'topic' => $this->topic,
            'language' => $this->language,
            'fighters' => $this->fighters,
            'rounds' => array_map(
                fn (array $roll, int $i) => $roll + ($this->story['rounds'][$i] ?? []),
                $this->script,
                array_keys($this->script),
            ),
            'winner' => $this->winner,
            'finale' => $this->story['finale'] ?? null,
            'url' => $this->url(),
        ];
    }
}
