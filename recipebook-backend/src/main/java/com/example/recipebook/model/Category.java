package com.example.recipebook.model;

import lombok.Getter;

@Getter
public enum Category {
    CAKES("Cakes"),
    COOKIES("Cookies"),
    MUFFINS("Muffins"),
    PIES("Pies"),
    TARTS("Tarts"),
    PASTRIES("Pastries");

    private final String dbValue;

    Category(String dbValue) {
        this.dbValue = dbValue;
    }

    @Override
    public String toString() {
        return dbValue; // ensures Spring saves the formatted string
    }
}

