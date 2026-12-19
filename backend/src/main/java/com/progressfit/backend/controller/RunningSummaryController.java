package com.progressfit.backend.controller;

import com.progressfit.backend.dto.RunningSummaryResponse;
import com.progressfit.backend.service.RunningSummaryService;
import com.progressfit.backend.service.RunningSummaryService.Period;

import java.time.LocalDate;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users/{userId}/running-summary")
@CrossOrigin(origins = "http://localhost:3000")
public class RunningSummaryController {

    private final RunningSummaryService service;

    public RunningSummaryController(RunningSummaryService service) {
        this.service = service;
    }

    @GetMapping
    public RunningSummaryResponse getSummary(
        @PathVariable("userId") Long userId,
        @RequestParam(name = "period", defaultValue = "ALL_TIME") Period period,
        @RequestParam(name = "date", required = false)
        @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
            return service.getSummary(userId, period, date);
        }
}
