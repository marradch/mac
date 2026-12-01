<?php

namespace App\Exception\Auth;

use RuntimeException;

class UserEmailNotVerifiedException extends RuntimeException
{
    public function __construct()
    {
        parent::__construct('User email is not verified');
    }

    public function getStatusCode(): int
    {
        return 400;
    }

    public function getErrorCode(): string
    {
        return 'user_email_not_verified';
    }
}