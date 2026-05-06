package com.valorlift.security;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest
class JwtTokenProviderTests {

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    @Test
    void shouldGenerateAndParseToken() {
        String token = jwtTokenProvider.generateToken("admin@valorlift.com", "ADMIN");

        assertTrue(jwtTokenProvider.validateToken(token));
        assertEquals("admin@valorlift.com", jwtTokenProvider.getEmailFromToken(token));
        assertEquals("ADMIN", jwtTokenProvider.getRoleFromToken(token));
    }
}
