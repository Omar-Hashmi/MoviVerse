package com.example.movieapp.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig {

  @Bean
  public WebMvcConfigurer corsConfigurer() {
    return new WebMvcConfigurer() {

      @Override
      public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOrigins("*")
                // 1. Added "OPTIONS" so your JWT preflight checks don't get blocked!
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                // 2. Added this so the backend accepts your 'Authorization' token header
                .allowedHeaders("*");
      }
    };
  }
}