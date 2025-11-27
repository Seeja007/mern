// src/components/CakePreview.js
import React from "react";
import { Stage, Layer, Circle, Rect, Text } from "react-konva";

const decorationColor = (type) => {
  switch (type.toLowerCase()) {
    case "sprinkles": return "#ff69b4";
    case "cherries": return "red";
    case "stars": return "gold";
    case "berries":
    case "fruits": return "#6b2e46";
    default: return "#ccc";
  }
};

const layerColors = [
  "#F3E5AB", // vanilla
  "#D2691E", // chocolate
  "#FFC0CB", // strawberry
  "#FF6347", // red velvet
  "#8B0000", // raspberry
  "#DAA520", // butterscotch
  "#6F4E37", // coffee
  "#FFE135", // pineapple
];

const CakePreview = ({ layers = [], decorations = [], message = "", color = "#F3E5AB" }) => {
  const cakeX = 150;
  const cakeY = 180;
  const cakeWidth = 200;
  const cakeHeight = 30;
  const spacing = 10;

  return (
    <div style={{ width: "100%", textAlign: "center" }}>
      <h3>🎂 Live Cake Preview (2D)</h3>
      <Stage width={500} height={400}>
        <Layer>
          {/* Draw each layer from bottom to top */}
          {layers.map((layer, index) => (
            <Rect
              key={index}
              x={cakeX}
              y={cakeY - index * (cakeHeight + spacing)}
              width={cakeWidth}
              height={cakeHeight}
              fill={layerColors[index % layerColors.length]}
              cornerRadius={10}
              shadowBlur={5}
            />
          ))}

          {/* Decorations on top */}
          {decorations.map((decoration, i) => (
            <Circle
              key={i}
              x={cakeX + 20 + i * 30}
              y={cakeY - layers.length * (cakeHeight + spacing) - 20}
              radius={8}
              fill={decorationColor(decoration)}
              shadowBlur={3}
            />
          ))}

          {/* Message on top layer */}
          {message && (
            <Text
              x={cakeX}
              y={cakeY - layers.length * (cakeHeight + spacing) - 50}
              width={cakeWidth}
              align="center"
              text={message}
              fontSize={16}
              fill="black"
              fontStyle="bold"
            />
          )}
        </Layer>
      </Stage>
    </div>
  );
};

export default CakePreview;
