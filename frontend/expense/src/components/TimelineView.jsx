// src/components/TimelineView.jsx
import React from "react";
import { Chrono } from "react-chrono";
import "./timeline.css"; // small css file we'll create next

export default function TimelineView({ expenses = [] }) {
  const items = expenses
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map((e) => {
      const date = e.date ? new Date(e.date) : new Date();
      const dateLabel = date.toLocaleDateString();

      const cardTitle = e.title || "Untitled";
      const cardSubtitle = `₹${Number(e.amount).toLocaleString()} • ${e.category || "Uncategorized"}`;
      const cardDetailedText = e.notes || "";

      return {
        title: dateLabel,
        cardTitle,
        cardSubtitle,
        cardDetailedText,
        id: e._id,
      };
    });

  return (
    <div className="timeline-wrapper">
      {items.length === 0 ? (
        <div className="timeline-empty">No expenses to show on the timeline.</div>
      ) : (
        <Chrono
          items={items}
          mode="VERTICAL"
          cardHeight={110}
          cardWidth={360}
          slideShow={false}
          disableClickOnCircle={false}
          scrollable
          hideControls
          theme={{
            primary: "#1f6feb",
            secondary: "#f7f9fb",
            cardBgColor: "#ffffff",
            cardForeColor: "#111827",
            titleColor: "#111827",
          }}
          style={{ height: "640px" }}
        />
      )}
    </div>
  );
}
