<?php

namespace App\Exception\Auth;

use RuntimeException;

class VerificationTokenInvalidException extends RuntimeException
{
    public function __construct()
    {
        parent::__construct('Verification token is invalid');
    }

    public function getStatusCode(): int
    {
        return 400;
    }

    public function getErrorCode(): string
    {
        return 'verification_token_invalid';
    }
}
