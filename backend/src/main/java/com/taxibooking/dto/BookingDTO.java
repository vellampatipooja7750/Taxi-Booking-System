package com.taxibooking.dto;

import com.taxibooking.enums.BookingStatus;
import java.time.LocalDateTime;

public class BookingDTO {
    private Long id;
    private String pickupPoint;
    private String dropPoint;
    private LocalDateTime pickupTime;
    private LocalDateTime dropTime;
    private Double fare;
    private BookingStatus bookingStatus;

    private Long taxiId;
    private String taxiNumber;
    private String driverName;
    private String driverNumber;

    private Long customerId;
    private String customerName;

    private String requestedAcType;
    private Integer requestedSeats;

    public BookingDTO() {}

    public BookingDTO(Long id, String pickupPoint, String dropPoint, LocalDateTime pickupTime, LocalDateTime dropTime, Double fare, BookingStatus bookingStatus, Long taxiId, String taxiNumber, String driverName, String driverNumber, Long customerId, String customerName, String requestedAcType, Integer requestedSeats) {
        this.id = id;
        this.pickupPoint = pickupPoint;
        this.dropPoint = dropPoint;
        this.pickupTime = pickupTime;
        this.dropTime = dropTime;
        this.fare = fare;
        this.bookingStatus = bookingStatus;
        this.taxiId = taxiId;
        this.taxiNumber = taxiNumber;
        this.driverName = driverName;
        this.driverNumber = driverNumber;
        this.customerId = customerId;
        this.customerName = customerName;
        this.requestedAcType = requestedAcType;
        this.requestedSeats = requestedSeats;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getPickupPoint() { return pickupPoint; }
    public void setPickupPoint(String pickupPoint) { this.pickupPoint = pickupPoint; }

    public String getDropPoint() { return dropPoint; }
    public void setDropPoint(String dropPoint) { this.dropPoint = dropPoint; }

    public LocalDateTime getPickupTime() { return pickupTime; }
    public void setPickupTime(LocalDateTime pickupTime) { this.pickupTime = pickupTime; }

    public LocalDateTime getDropTime() { return dropTime; }
    public void setDropTime(LocalDateTime dropTime) { this.dropTime = dropTime; }

    public Double getFare() { return fare; }
    public void setFare(Double fare) { this.fare = fare; }

    public BookingStatus getBookingStatus() { return bookingStatus; }
    public void setBookingStatus(BookingStatus bookingStatus) { this.bookingStatus = bookingStatus; }

    public Long getTaxiId() { return taxiId; }
    public void setTaxiId(Long taxiId) { this.taxiId = taxiId; }

    public String getTaxiNumber() { return taxiNumber; }
    public void setTaxiNumber(String taxiNumber) { this.taxiNumber = taxiNumber; }

    public String getDriverName() { return driverName; }
    public void setDriverName(String driverName) { this.driverName = driverName; }

    public String getDriverNumber() { return driverNumber; }
    public void setDriverNumber(String driverNumber) { this.driverNumber = driverNumber; }

    public Long getCustomerId() { return customerId; }
    public void setCustomerId(Long customerId) { this.customerId = customerId; }

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }

    public String getRequestedAcType() { return requestedAcType; }
    public void setRequestedAcType(String requestedAcType) { this.requestedAcType = requestedAcType; }

    public Integer getRequestedSeats() { return requestedSeats; }
    public void setRequestedSeats(Integer requestedSeats) { this.requestedSeats = requestedSeats; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private String pickupPoint;
        private String dropPoint;
        private LocalDateTime pickupTime;
        private LocalDateTime dropTime;
        private Double fare;
        private BookingStatus bookingStatus;
        private Long taxiId;
        private String taxiNumber;
        private String driverName;
        private String driverNumber;
        private Long customerId;
        private String customerName;
        private String requestedAcType;
        private Integer requestedSeats;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder pickupPoint(String pickupPoint) { this.pickupPoint = pickupPoint; return this; }
        public Builder dropPoint(String dropPoint) { this.dropPoint = dropPoint; return this; }
        public Builder pickupTime(LocalDateTime pickupTime) { this.pickupTime = pickupTime; return this; }
        public Builder dropTime(LocalDateTime dropTime) { this.dropTime = dropTime; return this; }
        public Builder fare(Double fare) { this.fare = fare; return this; }
        public Builder bookingStatus(BookingStatus bookingStatus) { this.bookingStatus = bookingStatus; return this; }
        public Builder taxiId(Long taxiId) { this.taxiId = taxiId; return this; }
        public Builder taxiNumber(String taxiNumber) { this.taxiNumber = taxiNumber; return this; }
        public Builder driverName(String driverName) { this.driverName = driverName; return this; }
        public Builder driverNumber(String driverNumber) { this.driverNumber = driverNumber; return this; }
        public Builder customerId(Long customerId) { this.customerId = customerId; return this; }
        public Builder customerName(String customerName) { this.customerName = customerName; return this; }
        public Builder requestedAcType(String requestedAcType) { this.requestedAcType = requestedAcType; return this; }
        public Builder requestedSeats(Integer requestedSeats) { this.requestedSeats = requestedSeats; return this; }

        public BookingDTO build() {
            return new BookingDTO(id, pickupPoint, dropPoint, pickupTime, dropTime, fare, bookingStatus, taxiId, taxiNumber, driverName, driverNumber, customerId, customerName, requestedAcType, requestedSeats);
        }
    }
}
