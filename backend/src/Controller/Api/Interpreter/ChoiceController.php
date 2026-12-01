<?php

namespace App\Controller\Api\Interpreter;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use App\AI\Service\Interpreter\ChoiceInterpreterService;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use App\DTO\Input\ChoiceDTO;

final class ChoiceController extends AbstractController
{
    public function __construct(
        private readonly ChoiceInterpreterService $service,
    ) {}

    #[Route('/api/interpreters/choice/{locale}', 'choice', methods: ['POST'])]
    public function interpret(string $locale, #[MapRequestPayload] ChoiceDTO $dto): JsonResponse
    {
        $result = $this->service->interpret($locale, $dto);

        return new JsonResponse($result);
    }
}
