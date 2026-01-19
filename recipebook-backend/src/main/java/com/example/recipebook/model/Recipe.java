package com.example.recipebook.model;

import com.example.recipebook.model.converter.CategoryConverter;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Positive;
import lombok.Data;
import org.hibernate.validator.constraints.URL;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Entity
@Data
public class Recipe {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Convert(converter = CategoryConverter.class)
    @Column(nullable = false)
    private Category category;

    @NotBlank
    @Column(nullable = false)
    private String name;

    private String description;

    @URL
    private String imgUrl;

    @ElementCollection
    @NotEmpty
    private Set<String> ingredients;

    @ElementCollection
    @OrderColumn(name = "instruction_order")
    @CollectionTable(name = "recipe_instructions", joinColumns = @JoinColumn(name = "recipe_id"))
    @NotEmpty
    private List<String> instructions;

    @Positive
    private Integer prepTimeMinutes;

    @Positive
    private Integer cookTimeMinutes;

    @Positive
    @Column(nullable = false)
    private Integer servings;

    @ElementCollection
    @Column(nullable = false)
    private Set<String> tags;

    @OneToMany(mappedBy = "recipe")
    private Set<Favourite> favouritedBy = new HashSet<>();
}
