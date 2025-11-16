<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Booking;
use App\Models\Review;
use App\Models\Movie;

class AdminController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function allUsers()
    {
        //
        return response() -> json(User::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function allbookings()
    {
        //
        return response() -> json(Booking::all());
    }

    /**
     * Display the specified resource.
     */
    public function allreviews()
    {
        //
        return response() -> json(Review::all());
      

    }

    /**
     * Update the specified resource in storage.
     */
    public function allMovies()
    {
        //
        return response() -> json(Movie::all());
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
