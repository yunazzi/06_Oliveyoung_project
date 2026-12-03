import * as S from './TextList.styles.ts';
import {Typography} from "@/components";

type Props = {
	type?: 'dash' | 'dot';
	textList?: textOptions[];
};

export type textOptions = {
	text?: string;
};

export const TextList = ({
	type = 'dot',
	textList = [],
}:Props) => {
	return (
		<S.TextList className={'info-text-list'} $type={type}>
			{textList.map((item, idx) => (
				<li className={`${type}-text info-text-item`} key={idx}>
					<Typography variant={'caption'} color={'gray700'}>
						{item.text}
					</Typography>
				</li>
			))}
		</S.TextList>
	)
}