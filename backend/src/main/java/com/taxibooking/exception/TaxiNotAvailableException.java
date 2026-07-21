package com.taxibooking.exception;

public class TaxiNotAvailableException extends RuntimeException {
    public TaxiNotAvailableException(String message) {
        super(message);
    }
}
