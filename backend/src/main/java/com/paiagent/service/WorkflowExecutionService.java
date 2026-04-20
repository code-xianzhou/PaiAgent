package com.paiagent.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.*;

@Slf4j
@Service
@RequiredArgsConstructor
public class WorkflowExecutionService {

    private final ObjectMapper objectMapper;

    /**
     * Mock workflow execution.
     * Parses the workflow graph and simulates each node's execution.
     */
    public Map<String, Object> execute(String nodesJson, String edgesJson, String userInput) {
        try {
            List<Map<String, Object>> nodes = objectMapper.readValue(nodesJson, new TypeReference<>() {});
            List<Map<String, Object>> edges = objectMapper.readValue(edgesJson, new TypeReference<>() {});

            // Build adjacency: source -> target
            Map<String, String> next = new HashMap<>();
            for (Map<String, Object> edge : edges) {
                next.put((String) edge.get("source"), (String) edge.get("target"));
            }

            // Find input node
            String currentId = nodes.stream()
                    .filter(n -> {
                        Map<String, Object> data = asMap(n.get("data"));
                        return "input".equals(data.get("category"));
                    })
                    .map(n -> (String) n.get("id"))
                    .findFirst()
                    .orElseThrow(() -> new RuntimeException("未找到输入节点"));

            // Build node lookup
            Map<String, Map<String, Object>> nodeMap = new HashMap<>();
            for (Map<String, Object> node : nodes) {
                nodeMap.put((String) node.get("id"), node);
            }

            // Execute the chain
            List<Map<String, Object>> executionLog = new ArrayList<>();
            String currentText = userInput;
            String audioUrl = null;

            while (currentId != null) {
                Map<String, Object> node = nodeMap.get(currentId);
                if (node == null) break;

                Map<String, Object> data = asMap(node.get("data"));
                String category = (String) data.get("category");
                String label = (String) data.get("label");

                Map<String, Object> stepLog = new LinkedHashMap<>();
                stepLog.put("nodeId", currentId);
                stepLog.put("label", label);
                stepLog.put("category", category);

                switch (category) {
                    case "input":
                        stepLog.put("output", userInput);
                        break;
                    case "llm":
                        // Mock LLM response
                        String llmResponse = String.format(
                            "【%s 回复】关于\"%s\"，这是一个非常有趣的话题。让我来为大家详细讲解一下...\n\n" +
                            "首先，我们需要理解其核心概念和实际应用场景。" +
                            "这段内容将被合成为自然流畅的语音播客，供听众收听。",
                            label, userInput
                        );
                        currentText = llmResponse;
                        stepLog.put("output", llmResponse);
                        break;
                    case "tool":
                        // Mock TTS - generate a fake audio URL
                        audioUrl = "/api/mock/audio/" + UUID.randomUUID() + ".mp3";
                        stepLog.put("output", audioUrl);
                        stepLog.put("audioUrl", audioUrl);
                        break;
                    case "output":
                        stepLog.put("output", audioUrl != null ? audioUrl : currentText);
                        break;
                    default:
                        stepLog.put("output", "unknown node type");
                }

                executionLog.add(stepLog);
                currentId = next.get(currentId);
            }

            Map<String, Object> result = new LinkedHashMap<>();
            result.put("success", true);
            result.put("input", userInput);
            result.put("finalOutput", audioUrl != null ? audioUrl : currentText);
            result.put("audioUrl", audioUrl);
            result.put("llmText", currentText);
            result.put("executionLog", executionLog);
            return result;

        } catch (Exception e) {
            log.error("Workflow execution failed", e);
            Map<String, Object> result = new LinkedHashMap<>();
            result.put("success", false);
            result.put("error", e.getMessage());
            return result;
        }
    }

    @SuppressWarnings("unchecked")
    private Map<String, Object> asMap(Object obj) {
        if (obj instanceof Map) {
            return (Map<String, Object>) obj;
        }
        return Collections.emptyMap();
    }
}
