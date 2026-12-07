package com.sahilkumar.chatboot.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ImageRequest(@Size(min = 1, max = 1000, message = "Image prompt must be between 1 and 1000 characters") String prompt) {
}
