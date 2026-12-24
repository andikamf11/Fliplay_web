<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call(CreatorSeeder::class);

        $user = User::firstOrCreate(
            ['email' => 'user@flipplay.com'],
            [
                'name' => 'User Demo FlipPlay',
                'password' => Hash::make('user123'),
            ]
        );
        $user->role = 'user';
        $user->save();
    }
}
