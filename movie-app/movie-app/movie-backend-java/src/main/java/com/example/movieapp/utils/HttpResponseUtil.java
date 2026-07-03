package com.example.movieapp.utils;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

public class HttpResponseUtil {

    // ✅ Success response (200 OK)
    public static ResponseEntity<Map<String, Object>> sendSuccess(String message, Object data) {
        Map<String, Object> response = new HashMap<>();
        response.put("message", message);
        if (data != null) {
            response.put("data", data);
        }
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }

    // ✅ Error response (custom status)
    public static ResponseEntity<Map<String, Object>> sendError(HttpStatus status, String message, Object error) {
        Map<String, Object> response = new HashMap<>();
        response.put("message", message);
        if (error != null) {
            response.put("error", error);
        }
        return ResponseEntity.status(status).body(response);
    }
}
