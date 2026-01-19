package com.example.recipebook.model;

import lombok.Data;

import java.util.List;
import java.util.Set;

@Data
public class RecipeDto {
    private Long id;

    private Category category;

    private String name;

    private String description;

    private String imgUrl;

    private Set<String> ingredients;

    private List<String> instructions;

    private Integer prepTimeMinutes;

    private Integer cookTimeMinutes;

    private Integer servings;

    private Set<String> tags;

    public static RecipeDto fromEntity(Recipe recipe) {
        RecipeDto dto = new RecipeDto();
        dto.setId(recipe.getId());
        dto.setCategory(recipe.getCategory());
        dto.setName(recipe.getName());
        dto.setDescription(recipe.getDescription());
        dto.setImgUrl(recipe.getImgUrl());
        dto.setIngredients(recipe.getIngredients()); // convert array to list
        dto.setInstructions(recipe.getInstructions());
        dto.setPrepTimeMinutes(recipe.getPrepTimeMinutes());
        dto.setCookTimeMinutes(recipe.getCookTimeMinutes());
        dto.setServings(recipe.getServings());
        dto.setTags(recipe.getTags());
        return dto;
    }
}
