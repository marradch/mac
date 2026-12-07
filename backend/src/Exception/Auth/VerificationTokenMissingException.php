<?php

namespace App\Exception\Auth;

use RuntimeException;

class VerificationTokenMissingException extends RuntimeException
{
    public function __construct()
    {
        parent::__construct('Verification token is required');
    }

    public function getStatusCode(): int
    {
        return 400;
    }

    public function getErrorCode(): string
    {
        return 'verification_token_missing';
    }
}
