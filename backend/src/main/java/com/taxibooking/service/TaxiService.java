package com.taxibooking.service;

import com.taxibooking.dto.TaxiDTO;

import java.util.List;

public interface TaxiService {
    TaxiDTO addTaxi(TaxiDTO taxiDTO);
    TaxiDTO getTaxiById(Long id);
    List<TaxiDTO> getAllTaxis();
    TaxiDTO updateTaxi(Long id, TaxiDTO taxiDTO);
    void deleteTaxi(Long id);
}
