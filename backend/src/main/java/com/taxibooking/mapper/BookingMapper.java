package com.taxibooking.mapper;

import com.taxibooking.dto.BookingDTO;
import com.taxibooking.entity.Booking;
import org.springframework.stereotype.Component;

@Component
public class BookingMapper {

    public BookingDTO toDTO(Booking booking) {
        if (booking == null) return null;

        BookingDTO dto = BookingDTO.builder()
                .id(booking.getId())
                .pickupPoint(booking.getPickupPoint())
                .dropPoint(booking.getDropPoint())
                .pickupTime(booking.getPickupTime())
                .dropTime(booking.getDropTime())
                .fare(booking.getFare())
                .bookingStatus(booking.getBookingStatus())
                .requestedAcType(booking.getRequestedAcType())
                .requestedSeats(booking.getRequestedSeats())
                .build();

        if (booking.getTaxi() != null) {
            dto.setTaxiId(booking.getTaxi().getId());
            dto.setTaxiNumber(booking.getTaxi().getTaxiNumber());
            dto.setDriverName(booking.getTaxi().getDriverName());
            dto.setDriverNumber(booking.getTaxi().getDriverNumber());
        }

        if (booking.getCustomer() != null) {
            dto.setCustomerId(booking.getCustomer().getId());
            dto.setCustomerName(booking.getCustomer().getCustomerName());
        }

        return dto;
    }
}
