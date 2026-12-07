package com.sahilkumar.chatboot.services;




import tools.jackson.databind.JsonNode;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;

import java.util.Map;

@Service
public class CloudflareImageService {

    private final RestClient restClient;

    @Value("${cloudflare.account-id}")
    private String accountId;

    @Value("${cloudflare.api-token}")
    private String apiToken;

    @Value("${cloudflare.model}")
    private String model;

    public CloudflareImageService(RestClient restClient) {
        this.restClient = restClient;
    }

    public String generateImage(String prompt) {

        String url = "https://api.cloudflare.com/client/v4/accounts/"
                + accountId
                + "/ai/run/"
                + model;

        Map<String, Object> requestBody = Map.of(
                "prompt", prompt,
                "steps", 4
        );

        try {
            JsonNode response = restClient.post()
                    .uri(url)
                    .header("Authorization", "Bearer " + apiToken)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(requestBody)
                    .retrieve()
                    .body(JsonNode.class);

            if (response == null ||
                    !response.path("success").asBoolean() ||
                    !response.path("result").hasNonNull("image")) {

                throw new RuntimeException(
                        "Cloudflare image generation failed: " + response
                );
            }

            String base64Image = response
                    .path("result")
                    .path("image")
                    .asText();

            if (base64Image.isBlank()) {
                throw new RuntimeException("Generated image is empty");
            }

            return "data:image/jpeg;base64," + base64Image;

        } catch (RestClientResponseException ex) {
            throw new RuntimeException("Cloudflare API error: " + ex.getResponseBodyAsString(), ex);
        }
    }
}
