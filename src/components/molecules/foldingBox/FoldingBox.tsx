import React, {useState} from "react";
import * as S from './FoldingBox.styles.ts';
import {Icon} from "@/components";

export type FoldOption = {
	title?: React.ReactNode;
	children?: React.ReactNode;
	closeChildren?: React.ReactNode;
}

type Props = {
	className?: string;
	foldList?: FoldOption[];
};

export const FoldingBox = ({
	className,
	foldList = [],
}:Props) => {
	const [openIndex, setOpenIndex] = useState<number | null>(null);

	const handleToggle = (idx: number) => {
		setOpenIndex(openIndex === idx ? null : idx); // 저장된 값에서 시작
	};

	return (
		<S.FoldingBox className={className}>
			<ul className="fold-list">
				{foldList.map((item,idx) => {
					const isOpen = openIndex === idx;

					return (
						<li className="fold-item" key={idx}>
							{/* 폴딩 헤더 */}
							<div className="fold-header">
								<div className="fold-title">
									{item.title}
								</div>
								<button
									type="button"
									className="btn-fold"
									onClick={() => handleToggle(idx)}
									aria-expanded={isOpen}
									aria-label={isOpen ? '닫기' : '열기'}
								>
									<Icon className={'icon-fold'} name={isOpen ? 'upArrow' : 'downArrow'} size="md" />
								</button>
							</div>
							{/* 폴딩 컨텐츠 */}
							{(isOpen || item.closeChildren) && (
							<div className="fold-content">

								{isOpen? item.children : item.closeChildren}
							</div>
							)}
						</li>
					)
				})}
			</ul>
		</S.FoldingBox>
	)
}