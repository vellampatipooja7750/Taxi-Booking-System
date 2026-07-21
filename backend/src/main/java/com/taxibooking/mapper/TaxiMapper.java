package com.taxibooking.mapper;

import com.taxibooking.dto.TaxiDTO;
import com.taxibooking.entity.Taxi;
import org.springframework.stereotype.Component;

@Component
public class TaxiMapper {

    public TaxiDTO toDTO(Taxi taxi) {
        if (taxi == null) return null;
        return TaxiDTO.builder()
                .id(taxi.getId())
                .taxiNumber(taxi.getTaxiNumber())
                .driverName(taxi.getDriverName())
                .driverNumber(taxi.getDriverNumber())
                .currentLocation(taxi.getCurrentLocation())
                .freeTime(taxi.getFreeTime())
                .totalEarnings(taxi.getTotalEarnings())
                .taxiStatus(taxi.getTaxiStatus())
                .acType(taxi.getAcType())
                .seatCapacity(taxi.getSeatCapacity())
                .build();
    }

    public Taxi toEntity(TaxiDTO dto) {
        if (dto == null) return null;
        return Taxi.builder()
                .taxiNumber(dto.getTaxiNumber())
                .driverName(dto.getDriverName())
                .driverNumber(dto.getDriverNumber())
                .currentLocation(dto.getCurrentLocation())
                .freeTime(dto.getFreeTime())
                .totalEarnings(dto.getTotalEarnings() != null ? dto.getTotalEarnings() : 0.0)
                .taxiStatus(dto.getTaxiStatus())
                .acType(dto.getAcType())
                .seatCapacity(dto.getSeatCapacity())
                .build();
    }

    public void updateEntityFromDTO(TaxiDTO dto, Taxi taxi) {
        taxi.setTaxiNumber(dto.getTaxiNumber());
        taxi.setDriverName(dto.getDriverName());
        taxi.setDriverNumber(dto.getDriverNumber());
        taxi.setCurrentLocation(dto.getCurrentLocation());
        taxi.setFreeTime(dto.getFreeTime());
        taxi.setAcType(dto.getAcType());
        taxi.setSeatCapacity(dto.getSeatCapacity());
        if (dto.getTaxiStatus() != null) taxi.setTaxiStatus(dto.getTaxiStatus());
        if (dto.getTotalEarnings() != null) taxi.setTotalEarnings(dto.getTotalEarnings());
    }
}
