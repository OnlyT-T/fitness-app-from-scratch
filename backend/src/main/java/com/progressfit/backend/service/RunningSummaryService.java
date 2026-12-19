package com.progressfit.backend.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.YearMonth;

import com.progressfit.backend.dto.RunningSummaryResponse;
import com.progressfit.backend.repository.RunningSummaryRepository;
import com.progressfit.backend.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@Transactional(readOnly = true)
public class RunningSummaryService {

    public enum Period { DAILY, MONTHLY, YEARLY, ALL_TIME }

    private final UserRepository users;
    private final RunningSummaryRepository summaries;

    public RunningSummaryService(UserRepository users, RunningSummaryRepository summaries) {
        this.users = users;
        this.summaries = summaries;
    }

    public RunningSummaryResponse getSummary(Long userId, Period period, LocalDate date) {
        if (period != Period.ALL_TIME && date == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "This period requires a date");
        }
        if (!users.existsById(userId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        }

        var totals = switch (period) {
            case ALL_TIME -> summaries.allTime(userId);

            case DAILY -> summaries.inPeriod(userId, date, date);

            case MONTHLY -> summaries.inPeriod(
                userId,
                date.withDayOfMonth(1), // starts at the first day of each month
                YearMonth.from(date).atEndOfMonth() // ends at the end of the selected month using method atEndOfMonth() of YearMonth
            );

            case YEARLY -> summaries.inPeriod(
                userId,
                date.withDayOfYear(1),
                date.withDayOfYear(date.lengthOfYear())
            );
        };

        // SUM returns NULL when COUNT is zero
        if (totals.getRunCount() == 0) {
            return new RunningSummaryResponse(0L, BigDecimal.ZERO, 0L, null);
        }

        BigDecimal distance = totals.getDistanceKm();
        Long seconds = totals.getDurationSec();

        // Use total time / total distance so each km has equal weight.
        BigDecimal pace = distance.signum() > 0
            ? BigDecimal.valueOf(seconds).divide(
                distance.multiply(BigDecimal.valueOf(60)),
                8,
                RoundingMode.HALF_UP
            )
            : null;

        return new RunningSummaryResponse(totals.getRunCount(), distance, seconds, pace);
    }
}
