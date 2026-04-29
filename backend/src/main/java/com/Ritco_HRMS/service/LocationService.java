package com.Ritco_HRMS.service;

import org.springframework.stereotype.Service;

@Service
public class LocationService {

    // Office location (Ritco Headquarters in Kigali)
    private static final double OFFICE_LATITUDE = -1.9441;
    private static final double OFFICE_LONGITUDE = 30.0619;
    private static final double ALLOWED_RADIUS_METERS = 100; // 100 meters
    
    public LocationVerificationResult verifyLocation(double latitude, double longitude) {
        double distance = calculateDistance(
            latitude, longitude,
            OFFICE_LATITUDE, OFFICE_LONGITUDE
        );
        
        boolean isWithinRadius = distance <= ALLOWED_RADIUS_METERS;
        
        return new LocationVerificationResult(
            isWithinRadius,
            distance,
            isWithinRadius ? "Within office premises" : 
                String.format("You are %.0f meters away from office", distance)
        );
    }
    
    // Haversine formula to calculate distance between two coordinates in meters
    private double calculateDistance(double lat1, double lon1, double lat2, double lon2) {
        final int R = 6371000; // Earth's radius in meters
        
        double latDistance = Math.toRadians(lat2 - lat1);
        double lonDistance = Math.toRadians(lon2 - lon1);
        
        double a = Math.sin(latDistance / 2) * Math.sin(latDistance / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(lonDistance / 2) * Math.sin(lonDistance / 2);
        
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        
        return R * c;
    }
    
    public static class LocationVerificationResult {
        private final boolean verified;
        private final double distanceFromOffice;
        private final String message;
        
        public LocationVerificationResult(boolean verified, double distanceFromOffice, String message) {
            this.verified = verified;
            this.distanceFromOffice = distanceFromOffice;
            this.message = message;
        }
        
        public boolean isVerified() { return verified; }
        public double getDistanceFromOffice() { return distanceFromOffice; }
        public String getMessage() { return message; }
    }
}