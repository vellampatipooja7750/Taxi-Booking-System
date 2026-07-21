package com.taxibooking.entity;

import com.taxibooking.enums.BookingStatus;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String pickupPoint;

    @Column(nullable = false)
    private String dropPoint;

    @Column(nullable = false)
    private LocalDateTime pickupTime;

    private LocalDateTime dropTime;

    private Double fare;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BookingStatus bookingStatus = BookingStatus.CONFIRMED;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "taxi_id")
    private Taxi taxi;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id")
    private Customer customer;

    private String requestedAcType;
    private Integer requestedSeats;

    public Booking() {}

    public Booking(Long id, String pickupPoint, String dropPoint, LocalDateTime pickupTime, LocalDateTime dropTime, Double fare, BookingStatus bookingStatus, Taxi taxi, Customer customer, String requestedAcType, Integer requestedSeats) {
        this.id = id;
        this.pickupPoint = pickupPoint;
        this.dropPoint = dropPoint;
        this.pickupTime = pickupTime;
        this.dropTime = dropTime;
        this.fare = fare;
        this.bookingStatus = bookingStatus != null ? bookingStatus : BookingStatus.CONFIRMED;
        this.taxi = taxi;
        this.customer = customer;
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

    public Taxi getTaxi() { return taxi; }
    public void setTaxi(Taxi taxi) { this.taxi = taxi; }

    public Customer getCustomer() { return customer; }
    public void setCustomer(Customer customer) { this.customer = customer; }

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
        private BookingStatus bookingStatus = BookingStatus.CONFIRMED;
        private Taxi taxi;
        private Customer customer;
        private String requestedAcType;
        private Integer requestedSeats;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder pickupPoint(String pickupPoint) { this.pickupPoint = pickupPoint; return this; }
        public Builder dropPoint(String dropPoint) { this.dropPoint = dropPoint; return this; }
        public Builder pickupTime(LocalDateTime pickupTime) { this.pickupTime = pickupTime; return this; }
        public Builder dropTime(LocalDateTime dropTime) { this.dropTime = dropTime; return this; }
        public Builder fare(Double fare) { this.fare = fare; return this; }
        public Builder bookingStatus(BookingStatus bookingStatus) { this.bookingStatus = bookingStatus; return this; }
        public Builder taxi(Taxi taxi) { this.taxi = taxi; return this; }
        public Builder customer(Customer customer) { this.customer = customer; return this; }
        public Builder requestedAcType(String requestedAcType) { this.requestedAcType = requestedAcType; return this; }
        public Builder requestedSeats(Integer requestedSeats) { this.requestedSeats = requestedSeats; return this; }

        public Booking build() {
            return new Booking(id, pickupPoint, dropPoint, pickupTime, dropTime, fare, bookingStatus, taxi, customer, requestedAcType, requestedSeats);
        }
    }
}
