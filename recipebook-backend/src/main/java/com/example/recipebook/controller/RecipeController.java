package com.example.recipebook.controller;

import com.example.recipebook.model.Category;
import com.example.recipebook.model.RecipeDto;
import com.example.recipebook.service.RecipeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
public class RecipeController {
    private RecipeService recipeService;

    public RecipeController(RecipeService recipeService) {
        this.recipeService = recipeService;
    }

    @GetMapping("recipes/{id}")
    public RecipeDto getById(@PathVariable Long id) throws Exception {
        try {
            return RecipeDto.fromEntity(recipeService.getById(id));
        } catch (Exception e) {
            return null;
        }
    }

    @GetMapping("/category/{category}")
    public List<RecipeDto> getByCategory(@PathVariable String category) {
        Category cat;

        if (category.equalsIgnoreCase("all")) {
            return recipeService.getAll()
                    .stream()
                    .map(RecipeDto::fromEntity)
                    .toList();
        }

        try {
            // Convert string to enum (case-insensitive)
            cat = Category.valueOf(category.toUpperCase());
        } catch (IllegalArgumentException e) {
            // If invalid category, return empty list or throw 400
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid category: " + category
            );
        }

        // Call service with enum
        return recipeService.getByCategory(cat)
                .stream()
                .map(RecipeDto::fromEntity)
                .toList();
    }

    @GetMapping("/results")
    public List<RecipeDto> getByName(@RequestParam("q") String query) {
        return recipeService.getByNameContainingIgnoreCase(query)
                .stream()
                .map(RecipeDto::fromEntity)
                .toList();
    }
}
