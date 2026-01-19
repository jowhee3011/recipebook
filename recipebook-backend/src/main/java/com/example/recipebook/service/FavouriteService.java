package com.example.recipebook.service;

import com.example.recipebook.model.Recipe;
import com.example.recipebook.repository.FavouriteRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FavouriteService {

    private FavouriteRepository favouriteRepository;

    public List<Recipe> getPopularRecipes() {
        return favouriteRepository.findPopularRecipes(PageRequest.of(0, 5));
    }
}
