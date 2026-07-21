package com.taxibooking.mapper;

import com.taxibooking.dto.CustomerDTO;
import com.taxibooking.entity.Customer;
import org.springframework.stereotype.Component;

@Component
public class CustomerMapper {

    public CustomerDTO toDTO(Customer customer) {
        if (customer == null) return null;
        return CustomerDTO.builder()
                .id(customer.getId())
                .customerName(customer.getCustomerName())
                .mobileNumber(customer.getMobileNumber())
                .email(customer.getEmail())
                .build();
    }

    public Customer toEntity(CustomerDTO dto) {
        if (dto == null) return null;
        return Customer.builder()
                .customerName(dto.getCustomerName())
                .mobileNumber(dto.getMobileNumber())
                .email(dto.getEmail())
                .build();
    }

    public void updateEntityFromDTO(CustomerDTO dto, Customer customer) {
        customer.setCustomerName(dto.getCustomerName());
        customer.setMobileNumber(dto.getMobileNumber());
        customer.setEmail(dto.getEmail());
    }
}
