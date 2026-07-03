package com.example.movieapp.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.example.movieapp.model.Movie;

public interface MovieRepository extends MongoRepository<Movie, String> {}
