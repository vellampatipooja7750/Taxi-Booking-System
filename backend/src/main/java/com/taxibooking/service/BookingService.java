package com.taxibooking.service;

import com.taxibooking.dto.BookingDTO;
import com.taxibooking.dto.BookingRequestDTO;

import java.util.List;

public interface BookingService {
    BookingDTO bookTaxi(BookingRequestDTO request);
    BookingDTO cancelBooking(Long bookingId);
    BookingDTO getBookingById(Long id);
    List<BookingDTO> getAllBookings();
    BookingDTO completeBooking(Long bookingId);
}
