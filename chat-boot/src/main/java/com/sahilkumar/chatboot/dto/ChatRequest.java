package com.sahilkumar.chatboot.dto;

import jakarta.validation.constraints.NotBlank;

public record ChatRequest(@NotBlank(message = "Prompt cannot be empty") String prompt) {

}
