

package com.Ritco_HRMS.service;

import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
public class CacheServiceImpl implements CacheService {

    private final Map<String, CacheEntry> cache = new HashMap<>();

    private static class CacheEntry {
        String value; // Can store either 2FA code or email (for reset tokens)
        LocalDateTime expiry;

        CacheEntry(String value, int expirySeconds) {
            this.value = value;
            this.expiry = LocalDateTime.now().plusSeconds(expirySeconds);
        }
    }

    @Override
    public void store2FACode(String email, String code, int expirySeconds) {
        cache.put("2fa:" + email, new CacheEntry(code, expirySeconds));
    }

    @Override
    public String get2FACode(String email) {
        CacheEntry entry = cache.get("2fa:" + email);
        if (entry != null && entry.expiry.isAfter(LocalDateTime.now())) {
            return entry.value;
        }
        cache.remove("2fa:" + email); // Clean up expired or invalid entries
        return null;
    }

    @Override
    public void remove2FACode(String email) { // IMPLEMENT THIS METHOD
        cache.remove("2fa:" + email);
    }

    @Override
    public void storeResetToken(String email, String resetToken, int expirySeconds) {
        cache.put("reset:" + resetToken, new CacheEntry(email, expirySeconds));
    }

    @Override
    public String getEmailByResetToken(String token) {
        CacheEntry entry = cache.get("reset:" + token);
        if (entry != null && entry.expiry.isAfter(LocalDateTime.now())) {
            return entry.value;
        }
        cache.remove("reset:" + token); // Clean up expired or invalid entries
        return null;
    }

    @Override
    public void removeResetToken(String token) {
        cache.remove("reset:" + token);
    }

    // For testing or debugging purposes (optional)
    public Map<String, CacheEntry> getCache() {
        return cache;
    }
}