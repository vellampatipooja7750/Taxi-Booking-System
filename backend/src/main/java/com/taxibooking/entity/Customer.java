package com.taxibooking.entity;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "customers")
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String customerName;

    @Column(nullable = false)
    private String mobileNumber;

    @Column(unique = true, nullable = false)
    private String email;

    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Booking> bookings = new ArrayList<>();

    public Customer() {}

    public Customer(Long id, String customerName, String mobileNumber, String email, List<Booking> bookings) {
        this.id = id;
        this.customerName = customerName;
        this.mobileNumber = mobileNumber;
        this.email = email;
        this.bookings = bookings != null ? bookings : new ArrayList<>();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }

    public String getMobileNumber() { return mobileNumber; }
    public void setMobileNumber(String mobileNumber) { this.mobileNumber = mobileNumber; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public List<Booking> getBookings() { return bookings; }
    public void setBookings(List<Booking> bookings) { this.bookings = bookings; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private String customerName;
        private String mobileNumber;
        private String email;
        private List<Booking> bookings = new ArrayList<>();

        public Builder id(Long id) { this.id = id; return this; }
        public Builder customerName(String customerName) { this.customerName = customerName; return this; }
        public Builder mobileNumber(String mobileNumber) { this.mobileNumber = mobileNumber; return this; }
        public Builder email(String email) { this.email = email; return this; }
        public Builder bookings(List<Booking> bookings) { this.bookings = bookings; return this; }

        public Customer build() {
            return new Customer(id, customerName, mobileNumber, email, bookings);
        }
    }
}
