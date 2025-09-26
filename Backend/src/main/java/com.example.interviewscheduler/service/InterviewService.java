package com.example.interviewscheduler.service;

import com.example.interviewscheduler.model.Interview;
import com.example.interviewscheduler.repository.InterviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class InterviewService {

    private final InterviewRepository interviewRepository;

    @Autowired
    public InterviewService(InterviewRepository interviewRepository) {
        this.interviewRepository = interviewRepository;
    }

    public Interview scheduleInterview(Interview interview) {
        return interviewRepository.save(interview);
    }

    public Optional<Interview> findInterviewById(Long id) {
        return interviewRepository.findById(id);
    }

    public void cancelInterview(Long id) {
        interviewRepository.deleteById(id);
    }
}