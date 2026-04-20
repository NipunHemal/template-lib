"use client";

import React from "react";
import { useEditor } from "./useEditor";

type EditableType = "text" | "image";

type IntrinsicElementName = keyof React.JSX.IntrinsicElements;

export type EditableProps<TAs extends IntrinsicElementName = "span"> = {
  as?: TAs;
  field: string;
  type?: EditableType;
} & Omit<React.JSX.IntrinsicElements[TAs], "as" | "children"> & {
    children?: React.ReactNode;
  };

export function Editable<TAs extends IntrinsicElementName = "span">({
  as,
  field,
  type = "text",
  children,
  ...rest
}: EditableProps<TAs>) {
  const { isEditable } = useEditor();
  const Comp = (as ?? "span") as any;

  return (
    <Comp
      {...rest}
      data-editable={isEditable ? "true" : "false"}
      data-field={field}
      data-type={type === "image" ? "image" : undefined}
      suppressContentEditableWarning={true}
    >
      {children}
    </Comp>
  );
}
