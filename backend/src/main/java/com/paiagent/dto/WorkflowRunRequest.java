package com.paiagent.dto;

import lombok.Data;

@Data
public class WorkflowRunRequest {
    private String workflowId;
    private String input;
}
