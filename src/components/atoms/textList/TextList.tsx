import * as S from './TextList.styles.ts';
import {Typography} from "@/components";
import React from "react";
import type {TypographyColor, TypographyWeight} from "@/components/atoms/typography/Typography.tsx";

type Props = {
	type?: 'dash' | 'dot';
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
	weight
}:Props) => {
	return (
		<S.TextList className={'info-text-list'} $type={type}>
			{textList.map((item, idx) => (
				<li className={`${type}-text info-text-item`} key={idx}>
					<Typography variant={'caption'} color={color} weight={weight}>
						{item.text}
					</Typography>
				</li>
			))}
		</S.TextList>
	)
}