package com.taxibooking.dto;

import com.taxibooking.enums.TaxiStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class TaxiDTO {
    private Long id;

    @NotBlank(message = "Taxi number is required")
    private String taxiNumber;

    @NotBlank(message = "Driver name is required")
    private String driverName;

    @NotBlank(message = "Driver number is required")
    private String driverNumber;

    private String currentLocation;
    private String freeTime;
    private Double totalEarnings;
    private TaxiStatus taxiStatus;

    @NotBlank(message = "AC type is required (AC or NON_AC)")
    private String acType;

    @NotNull(message = "Seat capacity is required")
    private Integer seatCapacity;

    public TaxiDTO() {}

    public TaxiDTO(Long id, String taxiNumber, String driverName, String driverNumber, String currentLocation, String freeTime, Double totalEarnings, TaxiStatus taxiStatus, String acType, Integer seatCapacity) {
        this.id = id;
        this.taxiNumber = taxiNumber;
        this.driverName = driverName;
        this.driverNumber = driverNumber;
        this.currentLocation = currentLocation;
        this.freeTime = freeTime;
        this.totalEarnings = totalEarnings;
        this.taxiStatus = taxiStatus;
        this.acType = acType;
        this.seatCapacity = seatCapacity;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTaxiNumber() { return taxiNumber; }
    public void setTaxiNumber(String taxiNumber) { this.taxiNumber = taxiNumber; }

    public String getDriverName() { return driverName; }
    public void setDriverName(String driverName) { this.driverName = driverName; }

    public String getDriverNumber() { return driverNumber; }
    public void setDriverNumber(String driverNumber) { this.driverNumber = driverNumber; }

    public String getCurrentLocation() { return currentLocation; }
    public void setCurrentLocation(String currentLocation) { this.currentLocation = currentLocation; }

    public String getFreeTime() { return freeTime; }
    public void setFreeTime(String freeTime) { this.freeTime = freeTime; }

    public Double getTotalEarnings() { return totalEarnings; }
    public void setTotalEarnings(Double totalEarnings) { this.totalEarnings = totalEarnings; }

    public TaxiStatus getTaxiStatus() { return taxiStatus; }
    public void setTaxiStatus(TaxiStatus taxiStatus) { this.taxiStatus = taxiStatus; }

    public String getAcType() { return acType; }
    public void setAcType(String acType) { this.acType = acType; }

    public Integer getSeatCapacity() { return seatCapacity; }
    public void setSeatCapacity(Integer seatCapacity) { this.seatCapacity = seatCapacity; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private String taxiNumber;
        private String driverName;
        private String driverNumber;
        private String currentLocation;
        private String freeTime;
        private Double totalEarnings;
        private TaxiStatus taxiStatus;
        private String acType;
        private Integer seatCapacity;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder taxiNumber(String taxiNumber) { this.taxiNumber = taxiNumber; return this; }
        public Builder driverName(String driverName) { this.driverName = driverName; return this; }
        public Builder driverNumber(String driverNumber) { this.driverNumber = driverNumber; return this; }
        public Builder currentLocation(String currentLocation) { this.currentLocation = currentLocation; return this; }
        public Builder freeTime(String freeTime) { this.freeTime = freeTime; return this; }
        public Builder totalEarnings(Double totalEarnings) { this.totalEarnings = totalEarnings; return this; }
        public Builder taxiStatus(TaxiStatus taxiStatus) { this.taxiStatus = taxiStatus; return this; }
        public Builder acType(String acType) { this.acType = acType; return this; }
        public Builder seatCapacity(Integer seatCapacity) { this.seatCapacity = seatCapacity; return this; }

        public TaxiDTO build() {
            return new TaxiDTO(id, taxiNumber, driverName, driverNumber, currentLocation, freeTime, totalEarnings, taxiStatus, acType, seatCapacity);
        }
    }
}
