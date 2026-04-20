package com.paiagent.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class WorkflowSaveRequest {
    private String id;

    @NotBlank(message = "工作流名称不能为空")
    private String name;

    @NotBlank(message = "节点数据不能为空")
    private String nodesJson;

    @NotBlank(message = "连线数据不能为空")
    private String edgesJson;
}
