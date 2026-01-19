package com.example.recipebook.repository;

import com.example.recipebook.model.Favourite;
import com.example.recipebook.model.Recipe;
import com.example.recipebook.model.User;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface FavouriteRepository {
    List<Favourite> findByUser(User user);

    List<Favourite> findByRecipe(Recipe recipe);

    @Query("SELECT f.recipe FROM Favourite f GROUP BY f.recipe ORDER BY COUNT(f) DESC")
    List<Recipe> findPopularRecipes(Pageable pageable);
}
