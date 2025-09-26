package com.example.interviewscheduler.service;

import com.example.interviewscheduler.model.Interviewer;
import com.example.interviewscheduler.repository.InterviewerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class InterviewerService {

    private final InterviewerRepository interviewerRepository;

    @Autowired
    public InterviewerService(InterviewerRepository interviewerRepository) {
        this.interviewerRepository = interviewerRepository;
    }

    public Interviewer addInterviewer(Interviewer interviewer) {
        return interviewerRepository.save(interviewer);
    }

    public Optional<Interviewer> getInterviewerById(Long id) {
        return interviewerRepository.findById(id);
    }

    public void removeInterviewer(Long id) {
        interviewerRepository.deleteById(id);
    }
}