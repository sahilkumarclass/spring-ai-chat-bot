package com.sahilkumar.chatboot.services;


import org.springframework.ai.image.ImageModel;
import org.springframework.ai.image.ImagePrompt;
import org.springframework.ai.image.ImageResponse;
import org.springframework.stereotype.Service;

@Service
public class ImageService {
    private final ImageModel imageModel;
    public ImageService(ImageModel imageModel) {
        this.imageModel = imageModel;
    }

    public ImageResponse generateImage(String prompt) {

        ImagePrompt imagePrompt = new ImagePrompt(prompt);

        return imageModel.call(imagePrompt);
    }
}
