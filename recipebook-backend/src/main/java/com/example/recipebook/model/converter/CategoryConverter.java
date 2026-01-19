package com.example.recipebook.model.converter;

import com.example.recipebook.model.Category;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter(autoApply = true)
public class CategoryConverter implements AttributeConverter<Category, String> {

    @Override
    public String convertToDatabaseColumn(Category category) {
        return category.getDbValue(); // store "Cakes" in DB
    }

    @Override
    public Category convertToEntityAttribute(String dbValue) {
        for (Category c : Category.values()) {
            if (c.getDbValue().equals(dbValue)) {
                return c;
            }
        }
        throw new IllegalArgumentException("Unknown category: " + dbValue);
    }
}

