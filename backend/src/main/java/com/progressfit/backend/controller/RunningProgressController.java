package com.progressfit.backend.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.progressfit.backend.dto.RunningProgressResponse;
import com.progressfit.backend.service.RunningProgressService;

@RestController
@RequestMapping("/api/users/{userId}/goals")
@CrossOrigin(origins = "http://localhost:3000")
public class RunningProgressController {
    
    private final RunningProgressService progressService;

    public RunningProgressController(RunningProgressService progressService) {
        this.progressService = progressService;
    }

    @GetMapping("/{goalId}/progress")
    public RunningProgressResponse getProgress(
        @PathVariable Long userId,
        @PathVariable Long goalId
    ) {
        return progressService.calculateProgress(userId, goalId);
    }
}
