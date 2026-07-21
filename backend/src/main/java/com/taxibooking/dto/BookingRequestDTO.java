package com.taxibooking.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

public class BookingRequestDTO {

    @NotNull(message = "Customer ID is required")
    private Long customerId;

    @NotBlank(message = "Pickup point is required")
    private String pickupPoint;

    @NotBlank(message = "Drop point is required")
    private String dropPoint;

    @NotNull(message = "Pickup time is required")
    private LocalDateTime pickupTime;

    @NotBlank(message = "AC type is required (AC or NON_AC)")
    private String acType;

    @NotNull(message = "Number of seats is required")
    private Integer requestedSeats;

    public BookingRequestDTO() {}

    public BookingRequestDTO(Long customerId, String pickupPoint, String dropPoint, LocalDateTime pickupTime, String acType, Integer requestedSeats) {
        this.customerId = customerId;
        this.pickupPoint = pickupPoint;
        this.dropPoint = dropPoint;
        this.pickupTime = pickupTime;
        this.acType = acType;
        this.requestedSeats = requestedSeats;
    }

    public Long getCustomerId() { return customerId; }
    public void setCustomerId(Long customerId) { this.customerId = customerId; }

    public String getPickupPoint() { return pickupPoint; }
    public void setPickupPoint(String pickupPoint) { this.pickupPoint = pickupPoint; }

    public String getDropPoint() { return dropPoint; }
    public void setDropPoint(String dropPoint) { this.dropPoint = dropPoint; }

    public LocalDateTime getPickupTime() { return pickupTime; }
    public void setPickupTime(LocalDateTime pickupTime) { this.pickupTime = pickupTime; }

    public String getAcType() { return acType; }
    public void setAcType(String acType) { this.acType = acType; }

    public Integer getRequestedSeats() { return requestedSeats; }
    public void setRequestedSeats(Integer requestedSeats) { this.requestedSeats = requestedSeats; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long customerId;
        private String pickupPoint;
        private String dropPoint;
        private LocalDateTime pickupTime;
        private String acType;
        private Integer requestedSeats;

        public Builder customerId(Long customerId) { this.customerId = customerId; return this; }
        public Builder pickupPoint(String pickupPoint) { this.pickupPoint = pickupPoint; return this; }
        public Builder dropPoint(String dropPoint) { this.dropPoint = dropPoint; return this; }
        public Builder pickupTime(LocalDateTime pickupTime) { this.pickupTime = pickupTime; return this; }
        public Builder acType(String acType) { this.acType = acType; return this; }
        public Builder requestedSeats(Integer requestedSeats) { this.requestedSeats = requestedSeats; return this; }

        public BookingRequestDTO build() {
            return new BookingRequestDTO(customerId, pickupPoint, dropPoint, pickupTime, acType, requestedSeats);
        }
    }
}
