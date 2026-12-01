<?php

namespace App\Controller\Api\Interpreter;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use App\AI\Service\Interpreter\TimeSpreadInterpreterService;
use App\Factory\TimeSpreadCardsFactory;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use App\DTO\Input\TimeSpreadDTO;

final class TimeSpreadController extends AbstractController
{
    public function __construct(
        private readonly TimeSpreadInterpreterService $service
    ) {}

    #[Route('/api/interpreters/time-spread/{locale}', 'time_spread', methods: ['POST'])]
    public function interpret(string $locale, #[MapRequestPayload] TimeSpreadDTO $timeSpreadDTO): JsonResponse
    {
        $result = $this->service->interpret($locale, $timeSpreadDTO);

        return new JsonResponse($result);
    }
}
