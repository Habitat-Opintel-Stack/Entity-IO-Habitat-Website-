"use client";

import { FieldTiles } from "@/components/entity-field";

export function FeatureGrid() {
  return (
    <div className="feat-stage">
      <div className="feat-board">
        <MobileBoardRows />
        <FieldTiles zones={["top"]} className="feat-grid" waveMark />
      </div>
      <FieldTiles zones={["join"]} className="feat-join feat-join-open" />
    </div>
  );
}

export function MobileBoardRows({ bottom = false }: { bottom?: boolean }) {
  return (
    <>
      <div className="mobile-board-rows mobile-board-rows-top" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => <span className="feat-tile" key={i} />)}
      </div>
      {bottom && <div className="mobile-board-rows mobile-board-rows-bottom" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => <span className="feat-tile" key={i} />)}
      </div>}
    </>
  );
}
