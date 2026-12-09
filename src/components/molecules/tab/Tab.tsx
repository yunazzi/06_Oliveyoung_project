import * as S from './Tab.styles';
import React, {useState} from "react";

type Props = {
	tabList?: tabsOptions[];
	tabContList?: tabContOptions[];
	type?: 'toggle' | 'box';
};

export type tabsOptions = {
	text?: string;
};

export type tabContOptions = {
	children?: React.ReactNode;
};

export const Tab = ({
	tabList = [],
	tabContList= [],
	type = 'toggle',
}:Props) => {
	const [activeIndex, setActiveIndex] = useState(0);

	return (
		<S.TabWrap $type={type}>
			{/* tabs */}
			<ul className="tabs">
				{tabList.map((item, idx) => (
					<li
						className={`tab-item ${activeIndex === idx ? 'active' : ''}`}
						key={idx}
						onClick={() => setActiveIndex(idx)}
					>
						<span className="tab-text">{item.text}</span>
					</li>
				))}
			</ul>
			{/* tab-content */}
			<div className="tab-content">
				{tabContList[activeIndex]?.children}
			</div>
		</S.TabWrap>
	)
}