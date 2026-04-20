package com.paiagent.service;

import com.paiagent.dto.WorkflowDTO;
import com.paiagent.dto.WorkflowSaveRequest;
import com.paiagent.entity.User;
import com.paiagent.entity.Workflow;
import com.paiagent.repository.WorkflowRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WorkflowService {

    private final WorkflowRepository workflowRepository;

    public List<WorkflowDTO> listByUser(Long userId) {
        return workflowRepository.findByUserIdOrderByUpdatedAtDesc(userId)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public WorkflowDTO getById(String id) {
        Workflow wf = workflowRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("工作流不存在: " + id));
        return toDTO(wf);
    }

    @Transactional
    public WorkflowDTO save(WorkflowSaveRequest request, User user) {
        Workflow wf;
        if (request.getId() != null && !request.getId().isBlank()) {
            wf = workflowRepository.findById(request.getId()).orElse(new Workflow());
        } else {
            wf = new Workflow();
        }
        wf.setName(request.getName());
        wf.setNodesJson(request.getNodesJson());
        wf.setEdgesJson(request.getEdgesJson());
        wf.setUser(user);
        wf = workflowRepository.save(wf);
        return toDTO(wf);
    }

    @Transactional
    public void delete(String id) {
        workflowRepository.deleteById(id);
    }

    private WorkflowDTO toDTO(Workflow wf) {
        WorkflowDTO dto = new WorkflowDTO();
        dto.setId(wf.getId());
        dto.setName(wf.getName());
        dto.setNodesJson(wf.getNodesJson());
        dto.setEdgesJson(wf.getEdgesJson());
        dto.setCreatedAt(wf.getCreatedAt() != null ? wf.getCreatedAt().toString() : null);
        dto.setUpdatedAt(wf.getUpdatedAt() != null ? wf.getUpdatedAt().toString() : null);
        return dto;
    }
}
