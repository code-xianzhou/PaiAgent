package com.paiagent.dto;

import lombok.Data;

@Data
public class WorkflowDTO {
    private String id;
    private String name;
    private String nodesJson;
    private String edgesJson;
    private String createdAt;
    private String updatedAt;
}
