"use client";

import React, { useEffect, useMemo } from "react";
import { useEditor } from "../../core";
import { mergeWithDefaults } from "../../utils";
import { defaultData } from "./defaultData";
import type { NewLandingSchemaType } from "./schema";
import { newLandingTheme } from "./theme";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Pricing } from "./components/Pricing";

export interface NewLandingTemplateProps {
	data?: Partial<NewLandingSchemaType>;
	isEditable?: boolean;
	onSave?: (data: NewLandingSchemaType) => void;
}

export function NewLandingTemplate({
	data,
	isEditable = false,
	onSave,
}: NewLandingTemplateProps) {
	const { setIsEditable, setOnSave, pageData } = useEditor();

	useEffect(() => {
		setIsEditable(isEditable);
	}, [isEditable, setIsEditable]);

	const mergedData = useMemo(() => {
		return mergeWithDefaults(data as any, defaultData);
	}, [data]);

	useEffect(() => {
		if (!onSave) return;

		setOnSave((changes) => {
			onSave({ ...(mergedData as any), __changes: changes } as any);
		});
	}, [onSave, setOnSave, mergedData]);

	return React.createElement(
		"main",
		{ className: newLandingTheme.wrapperClassName },
		React.createElement(Hero, { data: mergedData.hero }),
		React.createElement(Features, { data: mergedData.features }),
		React.createElement(Pricing, { data: mergedData.pricing }),
		React.createElement(
			"div",
			{ className: "hidden", "aria-hidden": true },
			JSON.stringify(pageData)
		)
	);
}
