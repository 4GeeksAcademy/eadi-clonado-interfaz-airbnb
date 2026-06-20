"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Stay } from "@/types/stay";
import { formatUYU } from "./mock-data";

type MapPanelProps = {
  stays: Stay[];
  selectedId: string | null;
  onPick: (id: string) => void;
  onOpenStay?: (id: string) => void;
  fullScreen?: boolean;
};

const TILE_SIZE = 256;
const MIN_ZOOM = 11;
const MAX_ZOOM = 17;
const INITIAL_CENTER = { latitude: -34.9011, longitude: -56.1645 };
const INITIAL_ZOOM = 13;

type Size = { width: number; height: number };
type Point = { x: number; y: number };

const project = (latitude: number, longitude: number, zoom: number): Point => {
  const sinLatitude = Math.sin((latitude * Math.PI) / 180);
  const worldSize = TILE_SIZE * 2 ** zoom;

  return {
    x: ((longitude + 180) / 360) * worldSize,
    y: (0.5 - Math.log((1 + sinLatitude) / (1 - sinLatitude)) / (4 * Math.PI)) * worldSize
  };
};

const unproject = (x: number, y: number, zoom: number) => {
  const worldSize = TILE_SIZE * 2 ** zoom;
  const longitude = (x / worldSize) * 360 - 180;
  const mercatorY = Math.PI - (2 * Math.PI * y) / worldSize;
  const latitude = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(mercatorY) - Math.exp(-mercatorY)));
  return { latitude, longitude };
};

const wrapLongitude = (longitude: number) => {
  let nextLongitude = longitude;
  while (nextLongitude < -180) nextLongitude += 360;
  while (nextLongitude > 180) nextLongitude -= 360;
  return nextLongitude;
};

const clampLatitude = (latitude: number) => Math.min(85, Math.max(-85, latitude));

export const MapPanel = ({ stays, selectedId, onPick, onOpenStay, fullScreen = false }: MapPanelProps) => {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [viewport, setViewport] = useState<Size>({ width: 0, height: 0 });
  const [zoom, setZoom] = useState(INITIAL_ZOOM);
  const [center, setCenter] = useState(INITIAL_CENTER);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const panStateRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    centerX: 0,
    centerY: 0
  });
  const pinchStateRef = useRef({
    active: false,
    startDistance: 0,
    startZoom: INITIAL_ZOOM
  });

  useEffect(() => {
    if (!viewportRef.current) {
      return;
    }

    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect) {
        setViewport({ width: rect.width, height: rect.height });
      }
    });

    observer.observe(viewportRef.current);
    return () => observer.disconnect();
  }, []);

  const centerWorld = useMemo(() => project(center.latitude, center.longitude, zoom), [center.latitude, center.longitude, zoom]);
  const topLeftWorld = {
    x: centerWorld.x - viewport.width / 2,
    y: centerWorld.y - viewport.height / 2
  };

  const tileCount = 2 ** zoom;
  const startTileX = Math.floor(topLeftWorld.x / TILE_SIZE) - 1;
  const endTileX = Math.floor((topLeftWorld.x + viewport.width) / TILE_SIZE) + 1;
  const startTileY = Math.floor(topLeftWorld.y / TILE_SIZE) - 1;
  const endTileY = Math.floor((topLeftWorld.y + viewport.height) / TILE_SIZE) + 1;

  const tileItems = [] as Array<{ key: string; x: number; y: number; z: number; left: number; top: number }>;
  for (let tileX = startTileX; tileX <= endTileX; tileX += 1) {
    for (let tileY = startTileY; tileY <= endTileY; tileY += 1) {
      if (tileY < 0 || tileY >= tileCount) {
        continue;
      }

      const wrappedTileX = ((tileX % tileCount) + tileCount) % tileCount;
      tileItems.push({
        key: `${zoom}-${wrappedTileX}-${tileY}`,
        x: wrappedTileX,
        y: tileY,
        z: zoom,
        left: tileX * TILE_SIZE - topLeftWorld.x,
        top: tileY * TILE_SIZE - topLeftWorld.y
      });
    }
  }

  const markerItems = stays
    .map((stay) => {
      const markerWorld = project(stay.latitude, stay.longitude, zoom);
      const screenX = markerWorld.x - topLeftWorld.x;
      const screenY = markerWorld.y - topLeftWorld.y;
      const visible =
        screenX >= -80 && screenX <= viewport.width + 80 && screenY >= -80 && screenY <= viewport.height + 80;

      return {
        stay,
        screenX,
        screenY,
        visible
      };
    })
    .filter((marker) => marker.visible);

  const startDrag = (clientX: number, clientY: number) => {
    if (!viewport.width || !viewport.height) {
      return;
    }

    panStateRef.current = {
      active: true,
      startX: clientX,
      startY: clientY,
      centerX: centerWorld.x,
      centerY: centerWorld.y
    };
  };

  const moveDrag = (clientX: number, clientY: number) => {
    if (!panStateRef.current.active || !viewport.width || !viewport.height) {
      return;
    }

    const deltaX = clientX - panStateRef.current.startX;
    const deltaY = clientY - panStateRef.current.startY;
    const nextWorldX = panStateRef.current.centerX - deltaX;
    const nextWorldY = panStateRef.current.centerY - deltaY;
    const nextCenter = unproject(nextWorldX, nextWorldY, zoom);

    setCenter({
      latitude: clampLatitude(nextCenter.latitude),
      longitude: wrapLongitude(nextCenter.longitude)
    });
  };

  const stopDrag = () => {
    panStateRef.current.active = false;
  };

  const applyZoom = (nextZoom: number, anchorX?: number, anchorY?: number) => {
    const clampedZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, nextZoom));
    if (clampedZoom === zoom || !viewport.width || !viewport.height) {
      return;
    }

    const anchorScreenX = anchorX ?? viewport.width / 2;
    const anchorScreenY = anchorY ?? viewport.height / 2;
    const anchorWorldX = topLeftWorld.x + anchorScreenX;
    const anchorWorldY = topLeftWorld.y + anchorScreenY;
    const scale = 2 ** (clampedZoom - zoom);
    const nextAnchorWorldX = anchorWorldX * scale;
    const nextAnchorWorldY = anchorWorldY * scale;

    const nextCenterWorldX = nextAnchorWorldX - anchorScreenX + viewport.width / 2;
    const nextCenterWorldY = nextAnchorWorldY - anchorScreenY + viewport.height / 2;
    const nextCenter = unproject(nextCenterWorldX, nextCenterWorldY, clampedZoom);

    setZoom(clampedZoom);
    setCenter({
      latitude: clampLatitude(nextCenter.latitude),
      longitude: wrapLongitude(nextCenter.longitude)
    });
  };

  const zoomIn = () => applyZoom(zoom + 1);
  const zoomOut = () => applyZoom(zoom - 1);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) {
      return;
    }

    const onWheelNative = (event: WheelEvent) => {
      event.preventDefault();
      event.stopPropagation();

      if (!viewportRef.current) {
        return;
      }

      const bounds = viewportRef.current.getBoundingClientRect();
      const anchorX = event.clientX - bounds.left;
      const anchorY = event.clientY - bounds.top;
      applyZoom(zoom + (event.deltaY < 0 ? 1 : -1), anchorX, anchorY);
    };

    node.addEventListener("wheel", onWheelNative, { passive: false });
    return () => node.removeEventListener("wheel", onWheelNative);
  }, [applyZoom, zoom]);

  const getTouchDistance = (
    touchA: { clientX: number; clientY: number },
    touchB: { clientX: number; clientY: number }
  ) => {
    const deltaX = touchA.clientX - touchB.clientX;
    const deltaY = touchA.clientY - touchB.clientY;
    return Math.hypot(deltaX, deltaY);
  };

  return (
    <div
      ref={viewportRef}
      className={[
        "relative overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-100",
        fullScreen ? "h-[62vh] sm:h-[72vh]" : "h-[42vh] min-h-[280px] sm:h-[48vh] sm:min-h-[360px]"
      ].join(" ")}
    >
      <div
        ref={containerRef}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse") {
            return;
          }

          const target = event.target as HTMLElement;
          if (target.closest("button")) {
            return;
          }

          event.preventDefault();
          (event.currentTarget as HTMLDivElement).setPointerCapture(event.pointerId);
          startDrag(event.clientX, event.clientY);
        }}
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") {
            return;
          }
          moveDrag(event.clientX, event.clientY);
        }}
        onPointerUp={(event) => {
          if (event.pointerType !== "mouse") {
            return;
          }
          stopDrag();
        }}
        onPointerCancel={(event) => {
          if (event.pointerType !== "mouse") {
            return;
          }
          stopDrag();
        }}
        onMouseLeave={stopDrag}
        onTouchStart={(event) => {
          event.preventDefault();
          event.stopPropagation();
          if (event.touches.length === 1) {
            const touch = event.touches[0];
            startDrag(touch.clientX, touch.clientY);
          }

          if (event.touches.length === 2) {
            pinchStateRef.current.active = true;
            pinchStateRef.current.startDistance = getTouchDistance(event.touches[0], event.touches[1]);
            pinchStateRef.current.startZoom = zoom;
            stopDrag();
          }
        }}
        onTouchMove={(event) => {
          event.preventDefault();
          event.stopPropagation();
          if (event.touches.length === 1 && !pinchStateRef.current.active) {
            const touch = event.touches[0];
            moveDrag(touch.clientX, touch.clientY);
            return;
          }

          if (event.touches.length === 2 && pinchStateRef.current.active) {
            const currentDistance = getTouchDistance(event.touches[0], event.touches[1]);
            const ratio = currentDistance / pinchStateRef.current.startDistance;
            const zoomDelta = Math.log2(ratio);
            const midX = (event.touches[0].clientX + event.touches[1].clientX) / 2;
            const midY = (event.touches[0].clientY + event.touches[1].clientY) / 2;
            const bounds = viewportRef.current?.getBoundingClientRect();
            if (!bounds) {
              return;
            }

            applyZoom(
              Math.round(pinchStateRef.current.startZoom + zoomDelta),
              midX - bounds.left,
              midY - bounds.top
            );
          }
        }}
        onTouchEnd={() => {
          pinchStateRef.current.active = false;
          stopDrag();
        }}
        className="h-full w-full touch-none overscroll-contain cursor-grab active:cursor-grabbing"
      >
        <div className="relative h-full w-full select-none overflow-hidden bg-[#d3ecff]">
          {tileItems.map((tile) => (
            <img
              key={tile.key}
              src={`https://tile.openstreetmap.org/${tile.z}/${tile.x}/${tile.y}.png`}
              alt=""
              draggable={false}
              className="pointer-events-none absolute h-64 w-64 max-w-none"
              style={{ left: tile.left, top: tile.top }}
            />
          ))}

          {markerItems.map((marker) => (
            <button
              key={marker.stay.id}
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => {
                onPick(marker.stay.id);
                onOpenStay?.(marker.stay.id);
              }}
              className={[
                "absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-1.5 text-sm font-semibold shadow-lg transition",
                selectedId === marker.stay.id
                  ? "border-rose-600 bg-rose-500 text-white"
                  : "border-neutral-300 bg-white/95 text-neutral-900 hover:scale-105"
              ].join(" ")}
              style={{ left: marker.screenX, top: marker.screenY }}
            >
              {formatUYU(marker.stay.nightlyPrice)}
            </button>
          ))}
        </div>
      </div>

      <div className="absolute right-4 top-4 flex flex-col gap-2">
        <button
          type="button"
          onClick={zoomIn}
          className="rounded-full border border-neutral-300 bg-white p-2 text-lg shadow-sm"
        >
          ＋
        </button>
        <button
          type="button"
          onClick={zoomOut}
          className="rounded-full border border-neutral-300 bg-white p-2 text-lg shadow-sm"
        >
          －
        </button>
      </div>

      <p className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-neutral-700 shadow-sm">
        Rueda: zoom · Arrastra: desplazar · Pinch: zoom tactil
      </p>
    </div>
  );
};
