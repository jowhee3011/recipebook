package com.example.recipebook.service;

import com.example.recipebook.model.Category;
import com.example.recipebook.model.Recipe;
import com.example.recipebook.repository.RecipeRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RecipeService {
    private RecipeRepository recipeRepository;

    public RecipeService(RecipeRepository recipeRepository) {
        this.recipeRepository = recipeRepository;
    }

    public List<Recipe> getAll() {
        return recipeRepository.findAll();
    }

    public Recipe getById(Long id) throws Exception {
        return recipeRepository.findById(id)
                .orElseThrow(Exception::new);
    }

    public List<Recipe> getByCategory(Category category) {
        return recipeRepository.findByCategory(category);
    }

    public List<Recipe> getByNameContainingIgnoreCase(String name) {
        return recipeRepository.findByNameContainingIgnoreCase(name);
    }
}
