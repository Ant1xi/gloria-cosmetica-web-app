package com.gloria.catalogo.common.error;

/** Recurso inexistente. La traduce el handler global a un 404. */
public class NotFoundException extends RuntimeException {

    public NotFoundException(String message) {
        super(message);
    }
}
