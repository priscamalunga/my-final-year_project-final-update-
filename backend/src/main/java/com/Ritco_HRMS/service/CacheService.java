package com.Ritco_HRMS.service;

public interface CacheService {
    void store2FACode(String email, String code, int expirySeconds);
    String get2FACode(String email);
      void remove2FACode(String email); // ADD THIS METHOD
    void storeResetToken(String email, String resetToken, int expirySeconds);
    String getEmailByResetToken(String token);
    void removeResetToken(String token);
}