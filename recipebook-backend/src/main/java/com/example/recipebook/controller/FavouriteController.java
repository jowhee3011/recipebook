package com.example.recipebook.controller;

import com.example.recipebook.model.RecipeDto;
import com.example.recipebook.service.FavouriteService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class FavouriteController {

    private FavouriteService favouriteService;

    @GetMapping("/favourites/popular")
    public List<RecipeDto> getPopularRecipes() {
        return favouriteService.getPopularRecipes()
                .stream()
                .map(RecipeDto::fromEntity)
                .toList();
    }
}
