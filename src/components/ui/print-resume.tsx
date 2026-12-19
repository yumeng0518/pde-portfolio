"use client";

export function PrintResume() {
  return (
    <button type="button" onClick={() => window.print()}>打印 / 另存 PDF</button>
  );
}
