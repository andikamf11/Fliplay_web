<?php

namespace App\Http\Controllers;

use App\Models\Pengguna;
use App\Models\Media;
use Illuminate\Http\Request;

class PenggunaController extends Controller
{
    public function index()
    {
        return response()->json(Pengguna::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'email' => 'required|email|unique:penggunas,email',
        ]);

        $pengguna = Pengguna::create($validated);

        return response()->json($pengguna, 201);
    }

    public function koleksi(Pengguna $pengguna)
    {
        return response()->json([
            'pengguna' => $pengguna->nama,
            'koleksi' => $pengguna->medias,
        ]);
    }

    public function tambahKoleksi(Pengguna $pengguna, Media $media)
    {
        if ($pengguna->medias()->where('media.id', $media->id)->exists()) {
            return response()->json([
                'message' => 'Media sudah ada dalam koleksi pengguna.'
            ], 409);
        }

        $pengguna->medias()->attach($media->id);

        return response()->json([
            'message' => 'Media berhasil ditambahkan ke koleksi.'
        ]);
    }

    public function hapusKoleksi(Pengguna $pengguna, Media $media)
    {
        $pengguna->medias()->detach($media->id);

        return response()->json([
            'message' => 'Media berhasil dihapus dari koleksi.'
        ]);
    }
}