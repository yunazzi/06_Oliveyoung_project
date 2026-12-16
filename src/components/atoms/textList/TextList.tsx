import * as S from './TextList.styles.ts';
import {Typography} from "@/components";
import React from "react";
import type {TypographyColor, TypographyWeight} from "@/components/atoms/typography/Typography.tsx";
import {colorClass} from "@/styles/colors.ts";

type Props = {
	type?: 'dash' | 'dot';
	size?: 'sm' | 'md'; // sm - caption | md - body
	textList?: textOptions[];
	color?: TypographyColor;
	weight?: TypographyWeight;
};

export type textOptions = {
	text?: React.ReactNode;
};

export const TextList = ({
	type = 'dot',
	textList = [],
	color,
	weight,
	size = 'sm',
}:Props) => {
	return (
		<S.TextList className={'info-text-list'} $type={type} $color={color}>
			{textList.map((item, idx) => (
				<li className={`${type}-text info-text-item ${color ? colorClass[color] : ''}`} key={idx}>
					<Typography variant={size === 'sm'?'caption':'body'} color={color} weight={weight}>
						{item.text}
					</Typography>
				</li>
			))}
		</S.TextList>
	)
}