<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Chef;
use App\Models\Dish;
use App\Models\Feature;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;

class ContentController extends Controller
{
    /**
     * Aggregate every piece of content the landing page needs in one request.
     */
    public function index(): JsonResponse
    {
        return response()->json([
            'popular_dishes' => Dish::where('is_popular', true)->latest('id')->get(),
            'categories' => Category::orderBy('sort_order')
                ->with(['dishes' => fn ($q) => $q->orderBy('id')])
                ->get(),
            'features' => Feature::orderBy('sort_order')->get(),
            'testimonials' => Testimonial::latest('id')->get(),
            'chefs' => Chef::orderBy('id')->get(),
        ]);
    }

    public function popularDishes(): JsonResponse
    {
        return response()->json(
            Dish::where('is_popular', true)->latest('id')->get()
        );
    }

    public function menu(): JsonResponse
    {
        return response()->json(
            Category::orderBy('sort_order')
                ->with(['dishes' => fn ($q) => $q->orderBy('id')])
                ->get()
        );
    }

    public function testimonials(): JsonResponse
    {
        return response()->json(Testimonial::latest('id')->get());
    }

    public function chefs(): JsonResponse
    {
        return response()->json(Chef::orderBy('id')->get());
    }

    public function features(): JsonResponse
    {
        return response()->json(Feature::orderBy('sort_order')->get());
    }
}
