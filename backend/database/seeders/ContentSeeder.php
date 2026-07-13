<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Chef;
use App\Models\Dish;
use App\Models\Feature;
use App\Models\Testimonial;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ContentSeeder extends Seeder
{
    public function run(): void
    {
        $img = fn (string $id) => "https://images.unsplash.com/photo-{$id}?auto=format&fit=crop&w=640&q=80";

        // A small palette of food photos reused across the menu, matching the design.
        $photos = [
            'pasta' => $img('1621996346565-e3dbc646d9a9'),
            'fries' => $img('1573080496219-bb080dd4f877'),
            'shawarma' => $img('1633436375153-d7045cb93e38'),
            'fish' => $img('1626777552726-4a6b54c97e46'),
            'burger' => $img('1568901346375-23c9450c58cd'),
            'pizza' => $img('1513104890138-7c749659a591'),
            'salad' => $img('1512621776951-a57141f2eefd'),
            'sushi' => $img('1579871494447-9811cf80d66c'),
            'noodles' => $img('1569718212165-3a8278d5f624'),
            'juice' => $img('1600271886742-f049cd451bba'),
            'dessert' => $img('1551024506-0bccd828d307'),
        ];

        // ----- Categories (menu tabs) -----
        $categoriesData = [
            ['name' => 'Special Foods', 'slug' => 'special-foods'],
            ['name' => 'Mexican', 'slug' => 'mexican'],
            ['name' => 'Italian', 'slug' => 'italian'],
            ['name' => 'Japanese', 'slug' => 'japanese'],
            ['name' => 'Drinks', 'slug' => 'drinks'],
            ['name' => 'Lunch', 'slug' => 'lunch'],
        ];

        $categories = [];
        foreach ($categoriesData as $i => $data) {
            $categories[$data['slug']] = Category::create([
                'name' => $data['name'],
                'slug' => $data['slug'],
                'sort_order' => $i,
            ]);
        }

        $desc = 'Pasta is a type of food typically made from an unleavened dough of wheat, water and eggs.';

        // Signature dishes shown as "Popular Dishes" and repeated across the menu.
        $signature = [
            ['name' => 'Pasta', 'price' => 35.00, 'rating' => 5, 'photo' => 'pasta'],
            ['name' => 'French Fries', 'price' => 55.00, 'rating' => 4, 'photo' => 'fries'],
            ['name' => 'Chicken Shawarma', 'price' => 35.00, 'rating' => 3, 'photo' => 'shawarma'],
            ['name' => 'Fish Curry', 'price' => 35.00, 'rating' => 5, 'photo' => 'fish'],
        ];

        // Popular dishes (top of the page).
        foreach ($signature as $dish) {
            Dish::create([
                'category_id' => $categories['special-foods']->id,
                'name' => $dish['name'],
                'slug' => Str::slug($dish['name']).'-popular',
                'description' => $desc,
                'price' => $dish['price'],
                'rating' => $dish['rating'],
                'image' => $photos[$dish['photo']],
                'is_popular' => true,
            ]);
        }

        // Extra dishes to flesh out categories for the "Regular Menu Pack" tabs.
        $extraByCategory = [
            'special-foods' => [
                ['name' => 'Grilled Salmon', 'price' => 42.00, 'photo' => 'fish'],
                ['name' => 'Beef Burger', 'price' => 28.00, 'photo' => 'burger'],
            ],
            'mexican' => [
                ['name' => 'Tacos Al Pastor', 'price' => 24.00, 'photo' => 'shawarma'],
                ['name' => 'Loaded Nachos', 'price' => 22.00, 'photo' => 'fries'],
                ['name' => 'Chicken Burrito', 'price' => 26.00, 'photo' => 'shawarma'],
                ['name' => 'Quesadilla', 'price' => 20.00, 'photo' => 'pizza'],
            ],
            'italian' => [
                ['name' => 'Creamy Pasta', 'price' => 35.00, 'photo' => 'pasta'],
                ['name' => 'Margherita Pizza', 'price' => 38.00, 'photo' => 'pizza'],
                ['name' => 'Truffle Risotto', 'price' => 44.00, 'photo' => 'pasta'],
                ['name' => 'Lasagna', 'price' => 32.00, 'photo' => 'pasta'],
            ],
            'japanese' => [
                ['name' => 'Salmon Sushi', 'price' => 48.00, 'photo' => 'sushi'],
                ['name' => 'Ramen Bowl', 'price' => 30.00, 'photo' => 'noodles'],
                ['name' => 'Teriyaki Chicken', 'price' => 34.00, 'photo' => 'shawarma'],
                ['name' => 'Yakisoba', 'price' => 29.00, 'photo' => 'noodles'],
            ],
            'drinks' => [
                ['name' => 'Fresh Orange Juice', 'price' => 12.00, 'photo' => 'juice'],
                ['name' => 'Berry Smoothie', 'price' => 14.00, 'photo' => 'juice'],
                ['name' => 'Iced Latte', 'price' => 10.00, 'photo' => 'juice'],
                ['name' => 'Mango Shake', 'price' => 13.00, 'photo' => 'juice'],
            ],
            'lunch' => [
                ['name' => 'Caesar Salad', 'price' => 18.00, 'photo' => 'salad'],
                ['name' => 'Club Sandwich', 'price' => 21.00, 'photo' => 'burger'],
                ['name' => 'Grilled Chicken Bowl', 'price' => 27.00, 'photo' => 'salad'],
                ['name' => 'Veggie Wrap', 'price' => 19.00, 'photo' => 'shawarma'],
            ],
        ];

        // Give every category the four signature dishes too, so each tab is full.
        foreach ($categories as $slug => $category) {
            foreach ($signature as $dish) {
                Dish::create([
                    'category_id' => $category->id,
                    'name' => $dish['name'],
                    'slug' => Str::slug($dish['name']).'-'.$slug,
                    'description' => $desc,
                    'price' => $dish['price'],
                    'rating' => $dish['rating'],
                    'image' => $photos[$dish['photo']],
                    'is_popular' => false,
                ]);
            }

            foreach ($extraByCategory[$slug] ?? [] as $dish) {
                Dish::create([
                    'category_id' => $category->id,
                    'name' => $dish['name'],
                    'slug' => Str::slug($dish['name']).'-'.$slug,
                    'description' => $desc,
                    'price' => $dish['price'],
                    'rating' => random_int(3, 5),
                    'image' => $photos[$dish['photo']],
                    'is_popular' => false,
                ]);
            }
        }

        // ----- Features ("We Are More Than Multiple Service") -----
        $features = [
            ['title' => 'Online Order', 'icon' => 'cart'],
            ['title' => 'Pre-Reservation', 'icon' => 'calendar'],
            ['title' => '24/7 Service', 'icon' => 'clock'],
            ['title' => 'Organized Foodie Place', 'icon' => 'store'],
            ['title' => 'Clean Kitchen', 'icon' => 'sparkles'],
            ['title' => 'Super Chefs', 'icon' => 'chef'],
        ];
        foreach ($features as $i => $feature) {
            Feature::create([...$feature, 'sort_order' => $i]);
        }

        // ----- Testimonials -----
        $quote = 'This place is great! Atmosphere is chill and cool but the staff is also really friendly. They know what they\'re doing and what they\'re talking about, and you can tell making the customers happy is their main priority.';
        $portrait = fn (string $id) => "https://images.unsplash.com/photo-{$id}?auto=format&fit=crop&w=120&h=120&q=80";
        $testimonials = [
            ['name' => 'Savannah Nguyen', 'role' => 'Food Blogger', 'avatar' => $portrait('1500648767791-00dcc994a43e')],
            ['name' => 'Esther Howard', 'role' => 'Regular Guest', 'avatar' => $portrait('1494790108377-be9c29b29330')],
            ['name' => 'Marvin McKinney', 'role' => 'Local Guide', 'avatar' => $portrait('1507003211169-0a1dd7228f2d')],
            ['name' => 'Jenny Wilson', 'role' => 'Food Critic', 'avatar' => $portrait('1438761681033-6461ffad8d80')],
        ];
        foreach ($testimonials as $t) {
            Testimonial::create([...$t, 'quote' => $quote, 'rating' => 5]);
        }

        // ----- Chefs -----
        $chefs = [
            ['name' => 'Savannah Nguyen', 'role' => 'Head Chef', 'img' => '1577219491135-ce391730fb2c'],
            ['name' => 'Esther Howard', 'role' => 'Pastry Chef', 'img' => '1583394293214-28ded15ee548'],
            ['name' => 'Marvin McKinney', 'role' => 'Sous Chef', 'img' => '1607631568010-a87245c0daf8'],
            ['name' => 'Albert Flores', 'role' => 'Grill Master', 'img' => '1581299894007-aaa50297cf16'],
        ];
        foreach ($chefs as $chef) {
            Chef::create([
                'name' => $chef['name'],
                'role' => $chef['role'],
                'image' => "https://images.unsplash.com/photo-{$chef['img']}?auto=format&fit=crop&w=400&h=460&q=80",
                'socials' => [
                    'facebook' => '#',
                    'twitter' => '#',
                    'instagram' => '#',
                ],
            ]);
        }
    }
}
