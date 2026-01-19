package com.example.recipebook.repository;

import com.example.recipebook.model.Category;
import com.example.recipebook.model.Recipe;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RecipeRepository extends JpaRepository<Recipe, Long> {

    @EntityGraph(attributePaths = {
            "ingredients",
            "instructions",
            "tags"
    })
    List<Recipe> findByCategory(Category category);

    @EntityGraph(attributePaths = {
            "ingredients",
            "instructions",
            "tags"
    })
    List<Recipe> findByNameContainingIgnoreCase(String name);
}
