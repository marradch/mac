<?php

namespace App\Exception\Auth;

use RuntimeException;

class UserEmailAlreadyVerifiedException extends RuntimeException
{
    public function __construct()
    {
        parent::__construct('User email is already verified');
    }

    public function getStatusCode(): int
    {
        return 400;
    }

    public function getErrorCode(): string
    {
        return 'user_email_already_verified';
    }
}
