import * as S from './Tab.styles';
import React from "react";

type Props = {
	tabList?: tabsOptions[];
	tabContList?: tabContOptions[];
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
}:Props) => {
	return (
		<S.TabWrap>
			{/* tabs */}
			<ul className="tabs">
				{tabList.map((item,idx) => (
					<li className="tab-item" key={idx}>
						<span className="tab-text">{item.text}</span>
					</li>
				))}
			</ul>
			{/* tab-content */}
			{tabContList.map((item,idx) => (
				<div className="tab-content" id={`tab-content-${idx}`} key={idx}>
					{item.children}
				</div>
			))}
		</S.TabWrap>
	)
}