package com.taxibooking.service.impl;

import com.taxibooking.dto.TaxiDTO;
import com.taxibooking.entity.Taxi;
import com.taxibooking.exception.ResourceNotFoundException;
import com.taxibooking.mapper.TaxiMapper;
import com.taxibooking.repository.TaxiRepository;
import com.taxibooking.service.TaxiService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TaxiServiceImpl implements TaxiService {

    private final TaxiRepository taxiRepository;
    private final TaxiMapper taxiMapper;

    public TaxiServiceImpl(TaxiRepository taxiRepository, TaxiMapper taxiMapper) {
        this.taxiRepository = taxiRepository;
        this.taxiMapper = taxiMapper;
    }

    @Override
    public TaxiDTO addTaxi(TaxiDTO taxiDTO) {
        Taxi taxi = taxiMapper.toEntity(taxiDTO);
        taxi = taxiRepository.save(taxi);
        return taxiMapper.toDTO(taxi);
    }

    @Override
    public TaxiDTO getTaxiById(Long id) {
        Taxi taxi = taxiRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Taxi", "id", id));
        return taxiMapper.toDTO(taxi);
    }

    @Override
    public List<TaxiDTO> getAllTaxis() {
        return taxiRepository.findAll()
                .stream()
                .map(taxiMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public TaxiDTO updateTaxi(Long id, TaxiDTO taxiDTO) {
        Taxi taxi = taxiRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Taxi", "id", id));
        taxiMapper.updateEntityFromDTO(taxiDTO, taxi);
        taxi = taxiRepository.save(taxi);
        return taxiMapper.toDTO(taxi);
    }

    @Override
    public void deleteTaxi(Long id) {
        if (!taxiRepository.existsById(id)) {
            throw new ResourceNotFoundException("Taxi", "id", id);
        }
        taxiRepository.deleteById(id);
    }
}
