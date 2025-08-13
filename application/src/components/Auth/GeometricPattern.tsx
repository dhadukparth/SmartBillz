import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";

const { width } = Dimensions.get("window");

export const GeometricPattern = () => {
  const colors = [
    "#FF6B9D",
    "#4ECDC4",
    "#45B7D1",
    "#96CEB4",
    "#FECA57",
    "#FF9FF3",
    "#54A0FF",
    "#5F27CD",
    "#00D2D3",
    "#FF9F43",
    "#A55EEA",
    "#26DE81",
    "#FD79A8",
    "#FDCB6E",
    "#6C5CE7",
  ];

  const generateShapes = () => {
    const shapes = [];
    const rows = 8;
    const cols = 4;
    const shapeSize = width / cols;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = col * shapeSize;
        const y = row * shapeSize;
        const colorIndex = (row + col) % colors.length;
        const shapeType = Math.floor(Math.random() * 4);

        shapes.push(
          <View
            key={`${row}-${col}`}
            style={[
              styles.shape,
              {
                left: x,
                top: y,
                width: shapeSize,
                height: shapeSize,
                backgroundColor: colors[colorIndex],
              },
            ]}
          >
            {shapeType === 0 && (
              <View
                style={[
                  styles.quarterCircle,
                  { backgroundColor: colors[(colorIndex + 1) % colors.length] },
                ]}
              />
            )}
            {shapeType === 1 && (
              <View
                style={[
                  styles.halfCircle,
                  { backgroundColor: colors[(colorIndex + 2) % colors.length] },
                ]}
              />
            )}
            {shapeType === 2 && (
              <View
                style={[
                  styles.triangle,
                  {
                    borderBottomColor: colors[(colorIndex + 3) % colors.length],
                  },
                ]}
              />
            )}
          </View>
        );
      }
    }
    return shapes;
  };

  return <View style={styles.patternContainer}>{generateShapes()}</View>;
};

const styles = StyleSheet.create({
  patternContainer: {
    flex: 1,
    position: "relative",
  },
  shape: {
    position: "absolute",
    overflow: "hidden",
  },
  quarterCircle: {
    position: "absolute",
    width: "50%",
    height: "50%",
    borderRadius: 100,
    top: 0,
    right: 0,
  },
  halfCircle: {
    position: "absolute",
    width: "100%",
    height: "50%",
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
    bottom: 0,
  },
  triangle: {
    position: "absolute",
    width: 0,
    height: 0,
    borderLeftWidth: 25,
    borderRightWidth: 25,
    borderBottomWidth: 43,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    top: "25%",
    left: "25%",
  },
});
