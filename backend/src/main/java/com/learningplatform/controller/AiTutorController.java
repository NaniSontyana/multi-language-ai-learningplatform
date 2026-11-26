package com.learningplatform.controller;

import com.learningplatform.dto.ApiResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@RestController
@RequestMapping("/ai-tutor")
@RequiredArgsConstructor
@Slf4j
public class AiTutorController {

    @Value("${app.ai.service.url}")
    private String aiServiceUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    @PostMapping("/ask")
    public ResponseEntity<ApiResponse<Map>> askQuestion(@RequestBody Map<String, Object> request) {
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(request, headers);

            ResponseEntity<Map> response = restTemplate.exchange(
                aiServiceUrl + "/ask",
                HttpMethod.POST,
                entity,
                Map.class
            );

            return ResponseEntity.ok(ApiResponse.success(response.getBody()));

        } catch (RestClientException e) {
            log.error("AI service unavailable: {}", e.getMessage());
            // Fallback response
            Map<String, Object> fallback = Map.of(
                "answer", "I'm sorry, the AI tutor is currently unavailable. " +
                    "Please refer to your textbook for this topic or try again later.",
                "answer_telugu", "క్షమించండి, AI ట్యూటర్ ప్రస్తుతం అందుబాటులో లేదు. " +
                    "దయచేసి ఈ అంశానికి మీ పాఠ్యపుస్తకాన్ని చూడండి లేదా తర్వాత మళ్ళీ ప్రయత్నించండి.",
                "sources", java.util.List.of(),
                "is_fallback", true
            );
            return ResponseEntity.ok(ApiResponse.success(fallback));
        }
    }
}
