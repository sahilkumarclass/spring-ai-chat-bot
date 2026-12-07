
package com.sahilkumar.chatboot.controllers;



import com.sahilkumar.chatboot.dto.ChatRequest;
import com.sahilkumar.chatboot.dto.ChatResponse;
import com.sahilkumar.chatboot.dto.ImageRequest;
import com.sahilkumar.chatboot.services.AiService;

import com.sahilkumar.chatboot.services.CloudflareImageService;
import com.sahilkumar.chatboot.services.ImageService;
import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ai")
public class AiController {

    private final AiService aiService;
    private final ImageService imageService;
    private final CloudflareImageService cloudflareImageService;
    public AiController(AiService aiService, CloudflareImageService cloudflareImageService,  ImageService imageService) {
        this.aiService = aiService;
        this.cloudflareImageService = cloudflareImageService;
        this.imageService = imageService;
    }

    @PostMapping("/chat")
    public ResponseEntity<?> chat(
            @Valid @RequestBody ChatRequest request) {

        var response = aiService.generateResponse(request.prompt());

        return ResponseEntity.ok(response);
    }
    @PostMapping("/response-image")
    public ResponseEntity<?> generateImage(
            @Valid @RequestBody ImageRequest request) {
        //var response = cloudflareImageService.generateImage(request.prompt());
        var response = imageService.generateImage(request.prompt());
        return ResponseEntity.ok(response);
    }
}