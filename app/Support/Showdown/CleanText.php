<?php

namespace App\Support\Showdown;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;

/** Match text is public, so it may not carry links, e-mail addresses or phone numbers. */
class CleanText implements ValidationRule
{
    private const PATTERNS = [
        '~(https?://|www\.)~i',
        '~\b[a-z0-9-]{2,}\.(com|net|org|io|ru|cn|xyz|top|info|biz|ug|nl|co|app|dev|me|ly)\b~i',
        '~[^\s@]+@[^\s@]+\.[a-z]{2,}~i',
        '~\+?\d[\d\s().-]{8,}\d~',
    ];

    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        foreach (self::PATTERNS as $pattern) {
            if (preg_match($pattern, (string) $value)) {
                $fail("The {$attribute} may not contain links, e-mail addresses or phone numbers.");

                return;
            }
        }
    }
}
