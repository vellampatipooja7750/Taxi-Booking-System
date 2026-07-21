package com.taxibooking.repository;

import com.taxibooking.entity.Taxi;
import com.taxibooking.enums.TaxiStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TaxiRepository extends JpaRepository<Taxi, Long> {
    List<Taxi> findByTaxiStatus(TaxiStatus status);
    List<Taxi> findByTaxiStatusAndAcTypeAndSeatCapacityGreaterThanEqual(
            TaxiStatus status, String acType, Integer seats);
    Optional<Taxi> findByTaxiNumber(String taxiNumber);
}
