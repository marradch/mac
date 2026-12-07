<?php

namespace App\Exception\Auth;

use RuntimeException;

class VerificationTokenExpiredException extends RuntimeException
{
    public function __construct()
    {
        parent::__construct('Verification token has expired');
    }

    public function getStatusCode(): int
    {
        return 410;
    }

    public function getErrorCode(): string
    {
        return 'verification_token_expired';
    }
}
