<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Media;
use App\Models\Pengguna;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        Pengguna::firstOrCreate(
            ['email' => 'andika@example.com'],
            ['nama' => 'Andika']
        );

        Pengguna::firstOrCreate(
            ['email' => 'budi@example.com'],
            ['nama' => 'Budi']
        );

        Media::firstOrCreate(
            ['judul' => 'The Raid: Redemption'],
            [
                'jenis' => 'Film',
                'genre' => 'Action',
            ]
        );

        Media::firstOrCreate(
            ['judul' => 'Laskar Pelangi'],
            [
                'jenis' => 'Film',
                'genre' => 'Drama',
            ]
        );

        Media::firstOrCreate(
            ['judul' => 'Pengabdi Setan'],
            [
                'jenis' => 'Film',
                'genre' => 'Horor',
            ]
        );

        Media::firstOrCreate(
            ['judul' => 'One Piece'],
            [
                'jenis' => 'Series',
                'genre' => 'Adventure',
            ]
        );
    }
}
