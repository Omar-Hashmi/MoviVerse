package com.example.movieapp.utils;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class LoggerUtil {

    private static final Logger logger = LoggerFactory.getLogger("movie-backend");

    // ✅ Info level
    public static void info(String message) {
        logger.info(message);
    }

    // ✅ Warn level
    public static void warn(String message) {
        logger.warn(message);
    }

    // ✅ Error level (with or without exception)
    public static void error(String message) {
        logger.error(message);
    }

    public static void error(String message, Throwable e) {
        logger.error(message, e);
    }

    // ✅ Debug level
    public static void debug(String message) {
        logger.debug(message);
    }
}
