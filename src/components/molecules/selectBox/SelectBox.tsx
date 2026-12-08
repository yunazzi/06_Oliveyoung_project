import * as S from './SelectBox.styles.ts';
import {useEffect, useRef, useState} from "react";
import {GoodsGroup, Tag, ThumbBox, Typography} from "@/components";
import type {TagData} from "@/components/molecules/prodUnit/ProdUnit.tsx";

export type SelectOption = {
	label?: string;
	value?: string;
	thumbImg?: string;
	tagName?: string;
	percent?: number;
	current?: number;
	tags?: TagData[];
}

type Props = {
	title?: string;
	type?: 'def' | 'footer';
	options?: SelectOption[];
	onChange?: (value: string) => void;
	id?: string;
}

export const SelectBox = ({
	title,
	type = 'def',
	options = [],
	onChange,
	id,
}:Props) => {
	const [open, setOpen] = useState(false);
    const [selectedIdx, setSelectedIdx] = useState(0);
    const wrapRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

	const handleSelect = (idx: number) => {
        const item = options[idx];
        setSelectedIdx(idx);
        setOpen(false);
        onChange?.(item.value ?? item.label ?? '');
    };

	return(
		<S.SelectBox ref={wrapRef} className="ui-select" $type={type} $open={open}>
			<div className="select-inner">
				<button
					id={id}
					type="button"
					className="select-btn"
					title={title}
					aria-haspopup="listbox"
					aria-expanded={open}
					onClick={() => setOpen((prev) => !prev)}
				>
					{options[selectedIdx]?.label}
				</button>
				{open && (
					<ul className="select-list" role="listbox">
						{options.map((item, idx) => (
							<li
								key={idx}
								role="option"
								aria-selected={idx === selectedIdx}
								className={idx === selectedIdx ? 'is-selected' : ''}
								onClick={() => handleSelect(idx)}
							>
								{/* 옵션변경 컨텐츠 */}
								{item.thumbImg ? (
									<S.SelectOptionBox>
										<div className="thumb-box">
											<ThumbBox key={idx} size={'xxxs'} thumbImg={item.thumbImg} thumbAlt={item.label}/>
										</div>
										<div className="info-box">
											<Typography weight={'medium'}>{item.label}</Typography>
											<div className="unit-box">
												<GoodsGroup
													percent={item.percent}
													percentVar={'subTitle'}
													currentVal={item.current}
													currentVar={'subTitle'}
												/>
													{item.tags?.map((t) => (
														<Tag key={t.text} size={'sm'} color={t.color} type={t.type}>
															{t.text}
														</Tag>
													))}
											</div>
										</div>
									</S.SelectOptionBox>
								):(
									<Typography weight={'medium'}>{item.label}</Typography>
								)}
							</li>
						))}
					</ul>
				)}
			</div>
		</S.SelectBox>
	);
};