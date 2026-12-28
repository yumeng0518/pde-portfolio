"use client";
import { Icon } from "@/components/folio/Shell";
export function Print(){
  return <button className="btn primary" type="button" onClick={()=>window.print()}><Icon name="print"/>打印或保存 PDF</button>;
}
