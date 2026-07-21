package com.taxibooking.service.impl;

import com.taxibooking.dto.BookingDTO;
import com.taxibooking.dto.BookingRequestDTO;
import com.taxibooking.entity.Booking;
import com.taxibooking.entity.Customer;
import com.taxibooking.entity.Taxi;
import com.taxibooking.enums.BookingStatus;
import com.taxibooking.enums.TaxiStatus;
import com.taxibooking.exception.ResourceNotFoundException;
import com.taxibooking.exception.TaxiNotAvailableException;
import com.taxibooking.mapper.BookingMapper;
import com.taxibooking.repository.BookingRepository;
import com.taxibooking.repository.CustomerRepository;
import com.taxibooking.repository.TaxiRepository;
import com.taxibooking.service.BookingService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class BookingServiceImpl implements BookingService {

    private static final Logger log = LoggerFactory.getLogger(BookingServiceImpl.class);

    private final BookingRepository bookingRepository;
    private final TaxiRepository taxiRepository;
    private final CustomerRepository customerRepository;
    private final BookingMapper bookingMapper;

    private static final double BASE_FARE = 50.0;
    private static final double RATE_PER_KM = 12.0;
    private static final double AC_SURCHARGE = 1.3;
    private static final double DEFAULT_DISTANCE_KM = 10.0;

    private static final Map<String, double[]> LOCATION_COORDINATES = Map.of(
            "A", new double[]{17.4960, 78.3614}, // Miyapur
            "B", new double[]{17.4849, 78.4011}, // Kukatpally
            "C", new double[]{17.4435, 78.3772}, // Hitech City
            "D", new double[]{17.4401, 78.3489}, // Gachibowli
            "E", new double[]{17.4483, 78.3915}, // Madhapur
            "F", new double[]{17.4399, 78.4983}  // Secunderabad
    );

    public BookingServiceImpl(BookingRepository bookingRepository, TaxiRepository taxiRepository, CustomerRepository customerRepository, BookingMapper bookingMapper) {
        this.bookingRepository = bookingRepository;
        this.taxiRepository = taxiRepository;
        this.customerRepository = customerRepository;
        this.bookingMapper = bookingMapper;
    }

    @Override
    @Transactional
    public BookingDTO bookTaxi(BookingRequestDTO request) {
        if (request.getPickupTime() != null && request.getPickupTime().isBefore(LocalDateTime.now().minusMinutes(10))) {
            throw new IllegalArgumentException("Pickup date and time cannot be in the past");
        }

        Customer customer = customerRepository.findById(request.getCustomerId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer", "id", request.getCustomerId()));

        List<Taxi> eligibleTaxis = taxiRepository
                .findByTaxiStatusAndAcTypeAndSeatCapacityGreaterThanEqual(
                        TaxiStatus.AVAILABLE,
                        request.getAcType().toUpperCase(),
                        request.getRequestedSeats()
                );

        if (eligibleTaxis.isEmpty()) {
            throw new TaxiNotAvailableException(
                    "No " + request.getAcType() + " taxi with " + request.getRequestedSeats()
                    + " seat(s) is currently available. Please try again later.");
        }

        Taxi nearestTaxi = findNearestTaxi(eligibleTaxis, request.getPickupPoint());

        double distance = calculateDistance(request.getPickupPoint(), request.getDropPoint());
        double fare = calculateFare(distance, request.getAcType());

        // Calculate estimated drop time based on distance (approx. 4 mins per km + 15 mins buffer, min 30 mins)
        long durationMinutes = Math.max(30, (long)(distance * 4 + 15));
        LocalDateTime estimatedDropTime = request.getPickupTime() != null
                ? request.getPickupTime().plusMinutes(durationMinutes)
                : LocalDateTime.now().plusMinutes(durationMinutes);

        Booking booking = Booking.builder()
                .pickupPoint(request.getPickupPoint())
                .dropPoint(request.getDropPoint())
                .pickupTime(request.getPickupTime())
                .dropTime(estimatedDropTime)
                .fare(fare)
                .bookingStatus(BookingStatus.CONFIRMED)
                .taxi(nearestTaxi)
                .customer(customer)
                .requestedAcType(request.getAcType().toUpperCase())
                .requestedSeats(request.getRequestedSeats())
                .build();

        nearestTaxi.setTaxiStatus(TaxiStatus.BOOKED);
        nearestTaxi.setCurrentLocation(request.getPickupPoint());
        taxiRepository.save(nearestTaxi);

        booking = bookingRepository.save(booking);
        log.info("Booking {} created — Taxi {} assigned to Customer {}",
                booking.getId(), nearestTaxi.getTaxiNumber(), customer.getCustomerName());

        return bookingMapper.toDTO(booking);
    }

    @Override
    @Transactional
    public BookingDTO cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking", "id", bookingId));

        if (booking.getBookingStatus() == BookingStatus.CANCELLED) {
            throw new IllegalStateException("Booking is already cancelled");
        }
        if (booking.getBookingStatus() == BookingStatus.COMPLETED) {
            throw new IllegalStateException("Cannot cancel a completed booking");
        }

        booking.setBookingStatus(BookingStatus.CANCELLED);

        if (booking.getTaxi() != null) {
            Taxi taxi = booking.getTaxi();
            taxi.setTaxiStatus(TaxiStatus.AVAILABLE);
            taxiRepository.save(taxi);
        }

        booking = bookingRepository.save(booking);
        log.info("Booking {} cancelled — Taxi {} is now AVAILABLE", bookingId,
                booking.getTaxi() != null ? booking.getTaxi().getTaxiNumber() : "N/A");

        return bookingMapper.toDTO(booking);
    }

    @Override
    @Transactional
    public BookingDTO completeBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking", "id", bookingId));

        if (booking.getBookingStatus() != BookingStatus.CONFIRMED) {
            throw new IllegalStateException("Only CONFIRMED bookings can be completed");
        }

        booking.setBookingStatus(BookingStatus.COMPLETED);
        booking.setDropTime(LocalDateTime.now()); // Set actual completion time

        if (booking.getTaxi() != null) {
            Taxi taxi = booking.getTaxi();
            taxi.setTaxiStatus(TaxiStatus.AVAILABLE);
            taxi.setCurrentLocation(booking.getDropPoint());
            double newEarnings = (taxi.getTotalEarnings() != null ? taxi.getTotalEarnings() : 0.0)
                    + (booking.getFare() != null ? booking.getFare() : 0.0);
            taxi.setTotalEarnings(newEarnings);
            taxiRepository.save(taxi);
        }

        booking = bookingRepository.save(booking);
        return bookingMapper.toDTO(booking);
    }

    @Override
    public BookingDTO getBookingById(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking", "id", id));
        return bookingMapper.toDTO(booking);
    }

    @Override
    public List<BookingDTO> getAllBookings() {
        return bookingRepository.findAll()
                .stream()
                .map(bookingMapper::toDTO)
                .collect(Collectors.toList());
    }

    private Taxi findNearestTaxi(List<Taxi> taxis, String pickupPoint) {
        double[] pickupCoords = parseCoordinates(pickupPoint);

        if (pickupCoords == null) {
            log.warn("Could not parse pickup coordinates: '{}'. Using first available taxi.", pickupPoint);
            return taxis.get(0);
        }

        Taxi nearest = null;
        double minDistance = Double.MAX_VALUE;

        for (Taxi taxi : taxis) {
            double[] taxiCoords = parseCoordinates(taxi.getCurrentLocation());
            if (taxiCoords != null) {
                double dist = euclideanDistance(pickupCoords[0], pickupCoords[1],
                        taxiCoords[0], taxiCoords[1]);
                if (dist < minDistance) {
                    minDistance = dist;
                    nearest = taxi;
                }
            }
        }

        return nearest != null ? nearest : taxis.get(0);
    }

    private double[] parseCoordinates(String location) {
        if (location == null || location.isBlank()) return null;
        String clean = location.trim().toUpperCase();
        if (LOCATION_COORDINATES.containsKey(clean)) {
            return LOCATION_COORDINATES.get(clean);
        }
        try {
            String[] parts = location.split(",");
            if (parts.length == 2) {
                return new double[]{
                        Double.parseDouble(parts[0].trim()),
                        Double.parseDouble(parts[1].trim())
                };
            }
        } catch (NumberFormatException e) {
            // Free text location
        }
        return null;
    }

    private double euclideanDistance(double lat1, double lng1, double lat2, double lng2) {
        double dLat = lat1 - lat2;
        double dLng = lng1 - lng2;
        return Math.sqrt(dLat * dLat + dLng * dLng);
    }

    private double calculateDistance(String from, String to) {
        double[] fromCoords = parseCoordinates(from);
        double[] toCoords = parseCoordinates(to);

        if (fromCoords != null && toCoords != null) {
            final double R = 6371;
            double dLat = Math.toRadians(toCoords[0] - fromCoords[0]);
            double dLng = Math.toRadians(toCoords[1] - fromCoords[1]);
            double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                    + Math.cos(Math.toRadians(fromCoords[0]))
                    * Math.cos(Math.toRadians(toCoords[0]))
                    * Math.sin(dLng / 2) * Math.sin(dLng / 2);
            double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            return Math.max(1.0, R * c);
        }

        log.debug("Could not compute distance from '{}' to '{}', using default {}km", from, to, DEFAULT_DISTANCE_KM);
        return DEFAULT_DISTANCE_KM;
    }

    private double calculateFare(double distanceKm, String acType) {
        double baseFare = BASE_FARE + (distanceKm * RATE_PER_KM);
        if ("AC".equalsIgnoreCase(acType)) {
            baseFare *= AC_SURCHARGE;
        }
        return Math.round(baseFare * 100.0) / 100.0;
    }
}
