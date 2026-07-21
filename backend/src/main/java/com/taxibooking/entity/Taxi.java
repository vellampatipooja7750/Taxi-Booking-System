package com.taxibooking.entity;

import com.taxibooking.enums.TaxiStatus;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "taxis")
public class Taxi {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String taxiNumber;

    @Column(nullable = false)
    private String driverName;

    @Column(nullable = false)
    private String driverNumber;

    private String currentLocation;
    private String freeTime;

    @Column(nullable = false)
    private Double totalEarnings = 0.0;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TaxiStatus taxiStatus = TaxiStatus.AVAILABLE;

    @Column(nullable = false)
    private String acType;

    @Column(nullable = false)
    private Integer seatCapacity;

    @OneToMany(mappedBy = "taxi", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Booking> bookings = new ArrayList<>();

    public Taxi() {}

    public Taxi(Long id, String taxiNumber, String driverName, String driverNumber, String currentLocation, String freeTime, Double totalEarnings, TaxiStatus taxiStatus, String acType, Integer seatCapacity, List<Booking> bookings) {
        this.id = id;
        this.taxiNumber = taxiNumber;
        this.driverName = driverName;
        this.driverNumber = driverNumber;
        this.currentLocation = currentLocation;
        this.freeTime = freeTime;
        this.totalEarnings = totalEarnings != null ? totalEarnings : 0.0;
        this.taxiStatus = taxiStatus != null ? taxiStatus : TaxiStatus.AVAILABLE;
        this.acType = acType;
        this.seatCapacity = seatCapacity;
        this.bookings = bookings != null ? bookings : new ArrayList<>();
    }

    // Getters & Setters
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

    public List<Booking> getBookings() { return bookings; }
    public void setBookings(List<Booking> bookings) { this.bookings = bookings; }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private String taxiNumber;
        private String driverName;
        private String driverNumber;
        private String currentLocation;
        private String freeTime;
        private Double totalEarnings = 0.0;
        private TaxiStatus taxiStatus = TaxiStatus.AVAILABLE;
        private String acType;
        private Integer seatCapacity;
        private List<Booking> bookings = new ArrayList<>();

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
        public Builder bookings(List<Booking> bookings) { this.bookings = bookings; return this; }

        public Taxi build() {
            return new Taxi(id, taxiNumber, driverName, driverNumber, currentLocation, freeTime, totalEarnings, taxiStatus, acType, seatCapacity, bookings);
        }
    }
}
