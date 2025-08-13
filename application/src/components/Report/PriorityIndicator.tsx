import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Options } from "../../types";

interface PriorityIndicatorProps {
  priority: string;
  priorities: Options[];
}

export const PriorityIndicator: React.FC<PriorityIndicatorProps> = ({
  priority,
  priorities,
}) => {
  const getPriorityColor = (priority: string): string => {
    switch (priority) {
      case "critical":
        return "#FF4444";
      case "high":
        return "#FF8800";
      case "medium":
        return "#FFA500";
      case "low":
        return "#4CAF50";
      default:
        return "#666";
    }
  };

  if (!priority) return null;

  const priorityLabel = priorities.find((p) => p.value === priority)?.label;

  return (
    <View style={priorityStyles.priorityIndicator}>
      <View
        style={[
          priorityStyles.priorityDot,
          { backgroundColor: getPriorityColor(priority) },
        ]}
      />
      <Text style={priorityStyles.priorityText}>Priority: {priorityLabel}</Text>
    </View>
  );
};

const priorityStyles = StyleSheet.create({
  priorityIndicator: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    padding: 8,
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
  },
  priorityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  priorityText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
});
