package com.progressfit.backend.repository;

import java.math.BigDecimal;
import java.time.LocalDate;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;
import org.springframework.data.repository.query.Param;

import com.progressfit.backend.entity.RunningActivity;

public interface RunningSummaryRepository extends Repository<RunningActivity, Long> {
    
    interface Totals {
        Long getRunCount();
        BigDecimal getDistanceKm();
        Long getDurationSec();
    }

    // JPQL uses entity properties, not PostgreSQL column names.
    String TOTALS = """
            SELECT COUNT(a) AS runCount,
                   SUM(a.distanceKm) AS distanceKm,
                   SUM(a.durationSec) AS durationSec
            FROM RunningActivity a
            WHERE a.user.id = :userId    
            """;

    @Query(TOTALS)
    Totals allTime(@Param("userId") Long userId);

    @Query(TOTALS + " and a.performedAt between :firstDay and :lastDay")
    Totals inPeriod(@Param("userId") Long userId,
                   @Param("firstDay") LocalDate firstDay,
                   @Param("lastDay") LocalDate lastDay);
}
