import styled from "styled-components";

export const TabWrap = styled.div`
	display: flex;
	flex-direction: column;
	gap: 12px;
	
	.tabs {
		display: flex;
		align-items: center;
		max-width: 160px;
		height: 36px;
		background: var(--color-common-white);
		border: 1px solid var(--color-gray-200);
		border-radius: 12px;
		padding: 4px;
		
		.tab-item {
			display: flex;
			align-items: center;
			justify-content: center;
			color: var(--color-gray-600);
			text-align: center;
			cursor: pointer;
			background: var(--color-common-white);
			//transition: background-color 0.3s;
			
			.tab-text {
				width: 64px;
			}
			
			&.active {
				background: var(--color-common-black);
				color: var(--color-common-white);
				border-radius: 8px;
				height: 28px;
				padding: 4px 10px;
			}
		}
	}
`;