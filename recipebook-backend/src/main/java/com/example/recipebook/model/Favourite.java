package com.example.recipebook.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(
        name = "favourites",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = {"user_id", "recipe_id"})
        }
)
public class Favourite {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne(optional = false)
    @JoinColumn(name = "recipe_id")
    private Recipe recipe;

    public Favourite() {}

    public Favourite(User user, Recipe recipe) {
        this.user = user;
        this.recipe = recipe;
    }
}

