<?php

namespace ${{_namespace}};

use App\Models\${{name}};
use Aventus\Laraventus\Controllers\ModelController;

/**
 * @extends ModelController<${{name}}, ${{name}}Request, ${{name}}Resource>
 */
class ${{name}}Controller extends ModelController
{

    public function defineModel(): string
    {
        return ${{name}}::class;
    }
    public function defineRequest(): string
    {
        return ${{name}}Request::class;
    }
    public function defineResource(): string
    {
        return ${{name}}Resource::class;
    }
    $details
}

