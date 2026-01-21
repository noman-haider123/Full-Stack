<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Tymon\JWTAuth\Facades\JWTAuth;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validated = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
        ]);
        if ($validated->fails()) {
            return response()->json([
                'error' => $validated->errors()->all(),
                'status' => false
            ], 422);
        }
        User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => bcrypt($request->password),
        ]);
        return response()->json([
            'message' => 'User registered successfully',
            'status' => true
        ], 201);
    }
    public function login(Request $request)
    {
        $validated = Validator::make($request->all(), [
            'email' => 'required|string|email',
            'password' => 'required|string|min:8',
        ]);
        if ($validated->fails()) {
            return response()->json([
                'error' => $validated->errors()->all(),
                'status' => false
            ], 422);
        }
        $credentials = $request->only('email', 'password');
        if (!$token = JWTAuth::attempt($credentials)) {
            return response()->json([
                'error' => 'Invalid Credentials',
                'status' => false
            ], 401);
        }
        return response()->json([
            'message' => 'User logged in successfully',
            'status' => true,
            'token' => $token,
            'name' => Auth::user()->name,
            'email' => Auth::user()->email
        ], 200);
    }
    public function logout()
    {
        JWTAuth::invalidate(JWTAuth::getToken());
        return response()->json([
            'message' => 'User logged out successfully',
            'status' => true
        ], 200);
    }
}
