package com.petcare.service;
import com.petcare.dtos.LoginRequestDTO;
import com.petcare.dtos.RegisterRequestDTO;
import com.petcare.dtos.AuthResponseDTO;

public interface AuthService {
    AuthResponseDTO register(RegisterRequestDTO request);
    AuthResponseDTO login(LoginRequestDTO request);
}
