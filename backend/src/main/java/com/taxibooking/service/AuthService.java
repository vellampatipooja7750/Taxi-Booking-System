package com.taxibooking.service;

import com.taxibooking.dto.AuthRequestDTO;
import com.taxibooking.dto.AuthResponseDTO;
import com.taxibooking.dto.SignupRequestDTO;

public interface AuthService {
    AuthResponseDTO signup(SignupRequestDTO request);
    AuthResponseDTO login(AuthRequestDTO request);
}
