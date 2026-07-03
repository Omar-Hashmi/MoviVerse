package com.example.movieapp.model;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "users")
public class User {

    @Id
    private String id;

    private String username;
    private String email;
    private String password;
    private String role;

    // Favorites and watched movies as full Movie objects
    // Option A: Embed movies directly
    private List<Movie> favorites = new ArrayList<>();
    private List<Movie> watched = new ArrayList<>();

    // Option B: Reference movies stored in a separate "movies" collection
    // Uncomment if you want DBRef instead of embedding
    // @DBRef
    // private List<Movie> favorites = new ArrayList<>();
    //
    // @DBRef
    // private List<Movie> watched = new ArrayList<>();

    // Getters
    public String getId() { return id; }
    public String getUsername() { return username; }
    public String getEmail() { return email; }
    public String getPassword() { return password; }
    public String getRole() { return role; }
    public List<Movie> getFavorites() { return favorites; }
    public List<Movie> getWatched() { return watched; }

    // Setters
    public void setId(String id) { this.id = id; }
    public void setUsername(String username) { this.username = username; }
    public void setEmail(String email) { this.email = email; }
    public void setPassword(String password) { this.password = password; }
    public void setRole(String role) { this.role = role; }
    public void setFavorites(List<Movie> favorites) { this.favorites = favorites; }
    public void setWatched(List<Movie> watched) { this.watched = watched; }
}
