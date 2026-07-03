package com.example.movieapp.utils;

public class ErrorHandler {

    public static String getErrorMessage(Exception e, String fallback) {
        if (e != null && e.getMessage() != null && !e.getMessage().isEmpty()) {
            return e.getMessage();
        }
        return fallback != null ? fallback : "Something went wrong";
    }
}
