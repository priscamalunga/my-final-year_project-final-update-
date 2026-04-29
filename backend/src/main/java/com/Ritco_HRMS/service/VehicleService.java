package com.Ritco_HRMS.service;

import com.Ritco_HRMS.model.Vehicle;
import com.Ritco_HRMS.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VehicleService {

    @Autowired
    private VehicleRepository vehicleRepository;

    public List<Vehicle> getAllVehicles() {
        return vehicleRepository.findAll();
    }

    public Vehicle getVehicleById(Long id) {
        return vehicleRepository.findById(id).orElse(null);
    }

    public Vehicle saveVehicle(Vehicle vehicle) {
        return vehicleRepository.save(vehicle);
    }

    public void deleteVehicle(Long id) {
        vehicleRepository.deleteById(id);
    }

    public List<Vehicle> searchVehicles(String keyword) {
        if (keyword == null || keyword.isEmpty()) return getAllVehicles();
        return vehicleRepository.findByRegistrationNumberContainingIgnoreCaseOrDriverNameContainingIgnoreCase(keyword, keyword);
    }
}