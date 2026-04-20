package com.paiagent.controller;

import com.paiagent.dto.*;
import com.paiagent.entity.User;
import com.paiagent.service.UserService;
import com.paiagent.service.WorkflowExecutionService;
import com.paiagent.service.WorkflowService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/workflows")
@RequiredArgsConstructor
public class WorkflowController {

    private final WorkflowService workflowService;
    private final WorkflowExecutionService executionService;
    private final UserService userService;

    @GetMapping
    public ApiResponse<List<WorkflowDTO>> list(@RequestHeader(value = "X-User-Id", defaultValue = "1") Long userId) {
        return ApiResponse.ok(workflowService.listByUser(userId));
    }

    @GetMapping("/{id}")
    public ApiResponse<WorkflowDTO> get(@PathVariable String id) {
        return ApiResponse.ok(workflowService.getById(id));
    }

    @PostMapping
    public ApiResponse<WorkflowDTO> save(
            @Valid @RequestBody WorkflowSaveRequest request,
            @RequestHeader(value = "X-User-Id", defaultValue = "1") Long userId) {
        User user = userService.getById(userId);
        return ApiResponse.ok(workflowService.save(request, user));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable String id) {
        workflowService.delete(id);
        return ApiResponse.ok();
    }

    @PostMapping("/run")
    public ApiResponse<Map<String, Object>> run(@RequestBody WorkflowRunRequest request) {
        WorkflowDTO wf = workflowService.getById(request.getWorkflowId());
        Map<String, Object> result = executionService.execute(
                wf.getNodesJson(), wf.getEdgesJson(), request.getInput());
        return ApiResponse.ok(result);
    }

    @PostMapping("/run-draft")
    public ApiResponse<Map<String, Object>> runDraft(@RequestBody Map<String, String> body) {
        String nodesJson = body.get("nodesJson");
        String edgesJson = body.get("edgesJson");
        String input = body.get("input");
        Map<String, Object> result = executionService.execute(nodesJson, edgesJson, input);
        return ApiResponse.ok(result);
    }
}
