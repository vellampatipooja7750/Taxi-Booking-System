package com.taxibooking.controller;

import com.taxibooking.dto.TaxiDTO;
import com.taxibooking.service.TaxiService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/taxis")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class TaxiController {

    private final TaxiService taxiService;

    public TaxiController(TaxiService taxiService) {
        this.taxiService = taxiService;
    }

    @PostMapping
    public ResponseEntity<TaxiDTO> addTaxi(@Valid @RequestBody TaxiDTO taxiDTO) {
        return ResponseEntity.status(HttpStatus.CREATED).body(taxiService.addTaxi(taxiDTO));
    }

    @GetMapping
    public ResponseEntity<List<TaxiDTO>> getAllTaxis() {
        return ResponseEntity.ok(taxiService.getAllTaxis());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TaxiDTO> getTaxiById(@PathVariable Long id) {
        return ResponseEntity.ok(taxiService.getTaxiById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaxiDTO> updateTaxi(
            @PathVariable Long id,
            @Valid @RequestBody TaxiDTO taxiDTO) {
        return ResponseEntity.ok(taxiService.updateTaxi(id, taxiDTO));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTaxi(@PathVariable Long id) {
        taxiService.deleteTaxi(id);
        return ResponseEntity.noContent().build();
    }
}
