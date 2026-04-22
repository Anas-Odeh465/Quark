import React, { useState } from "react";
import { Stage, Layer, Rect, Text, Line } from "react-konva";

const ERDiagram = () => {
  const [entities, setEntities] = useState([
    { id: 1, x: 100, y: 100, name: "User", color: "lightblue", font: "Arial" },
    { id: 2, x: 300, y: 100, name: "Order", color: "lightgreen", font: "Arial" }
  ]);

  const [relationships, setRelationships] = useState([]);
  const [draggingEntityId, setDraggingEntityId] = useState(null);

  // تغيير اسم الكيان
  const handleNameChange = (e, id) => {
    const newEntities = entities.map(entity =>
      entity.id === id ? { ...entity, name: e.target.value } : entity
    );
    setEntities(newEntities);
  };

  // تغيير اللون
  const handleColorChange = (color, id) => {
    const newEntities = entities.map(entity =>
      entity.id === id ? { ...entity, color } : entity
    );
    setEntities(newEntities);
  };

  // تغيير الخط
  const handleFontChange = (font, id) => {
    const newEntities = entities.map(entity =>
      entity.id === id ? { ...entity, font } : entity
    );
    setEntities(newEntities);
  };

  // التعامل مع السحب
  const handleDragMove = (e, id) => {
    const newEntities = entities.map(entity =>
      entity.id === id ? { ...entity, x: e.target.x(), y: e.target.y() } : entity
    );
    setEntities(newEntities);
  };

  // إنهاء السحب
  const handleDragEnd = (e, id) => {
    const newEntities = entities.map(entity =>
      entity.id === id ? { ...entity, x: e.target.x(), y: e.target.y() } : entity
    );
    setEntities(newEntities);
    setDraggingEntityId(null);  // تأكد من أن الكائن انتهى من السحب
  };

  // رسم العلاقات
  const renderRelations = () => {
    return relationships.map((rel, index) => {
      const fromEntity = entities.find(e => e.id === rel.from);
      const toEntity = entities.find(e => e.id === rel.to);
      if (!fromEntity || !toEntity) return null;

      return (
        <Line
          key={index}
          points={[
            fromEntity.x + 60, fromEntity.y + 25,
            toEntity.x + 60, toEntity.y + 25
          ]}
          stroke="black"
          strokeWidth={2}
        />
      );
    });
  };

  // إضافة كائن جديد عند إسقاطه على الـ Stage
  const handleDrop = (e) => {
    const pos = e.target.getStage().getPointerPosition();
    const newEntity = {
      id: Date.now(),
      x: pos.x,
      y: pos.y,
      name: "New Entity",
      color: "lightblue",
      font: "Arial"
    };
    setEntities([...entities, newEntity]);
  };

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar لإضافة كائنات جديدة */}
      <div
        style={{
          width: "150px",
          background: "#f0f0f0",
          padding: "10px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        }}
      >
        <div
          draggable
          onDragStart={(e) => e.dataTransfer.setData("text/plain", "newEntity")}
          style={{
            width: "100px",
            height: "50px",
            background: "lightblue",
            border: "1px solid black",
            textAlign: "center",
            lineHeight: "50px",
            cursor: "grab",
            marginBottom: "10px"
          }}
        >
          New Entity
        </div>
      </div>

      {/* Canvas رئيسي */}
      <div
        style={{ flex: 1 }}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()} // لتفعيل الإجراء عند السحب
      >
        <Stage width={800} height={600} style={{ border: "1px solid black" }}>
          <Layer>
            {/* رسم العلاقات */}
            {renderRelations()}

            {/* رسم الكيانات */}
            {entities.map(entity => (
              <React.Fragment key={entity.id}>
                <Rect
                  id={entity.id.toString()}
                  x={entity.x}
                  y={entity.y}
                  width={120}
                  height={50}
                  fill={entity.color}
                  stroke="black"
                  draggable
                  onDragMove={e => handleDragMove(e, entity.id)}
                  onDragEnd={e => handleDragEnd(e, entity.id)}
                />
                <Text
                  x={entity.x + 10}
                  y={entity.y + 15}
                  text={entity.name}
                  fontSize={16}
                  fontFamily={entity.font}
                  fill="black"
                  onClick={(e) => e.target.getStage().content.focus()}
                />
                <input
                  type="text"
                  value={entity.name}
                  onChange={(e) => handleNameChange(e, entity.id)}
                  style={{
                    position: "absolute",
                    top: entity.y + 20,
                    left: entity.x + 10,
                    width: "100px",
                    fontSize: "16px",
                    fontFamily: "Arial"
                  }}
                />
                <button
                  onClick={() => handleColorChange("lightgreen", entity.id)}
                  style={{ position: "absolute", top: entity.y + 60, left: entity.x + 10 }}
                >
                  Green
                </button>
                <button
                  onClick={() => handleFontChange("Verdana", entity.id)}
                  style={{ position: "absolute", top: entity.y + 90, left: entity.x + 10 }}
                >
                  Verdana Font
                </button>
              </React.Fragment>
            ))}
          </Layer>
        </Stage>
      </div>
    </div>
  );
};

export default ERDiagram;
