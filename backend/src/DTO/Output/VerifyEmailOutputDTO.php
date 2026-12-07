<?php

namespace App\DTO\Output;

final class VerifyEmailOutputDTO
{
    public function __construct(
        public readonly string $token,
        public readonly string $name,
    ) {
    }
}
