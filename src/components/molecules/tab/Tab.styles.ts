import styled, {css} from "styled-components";

type StyledProps = {
	$type?: 'toggle' | 'box';
}

const toggleStyles = css`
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

const boxStyles = css`
	.tabs {
		display: flex;
		align-items: center;
		gap: 8px;
		
		.tab-item {
			display: flex;
			align-items: center;
			justify-content: center;
			
			height: 36px;
			padding: 8px;
			border-radius: 8px;
			border: 1px solid var(--color-gray-300);
			background: var(--color-common-white);
			color: var(--color-gray-900);
			box-sizing: border-box;
			
			.tab-text {
				padding: 0 7px;
				line-height: 20px;
			}
			
			&.active {
				border: 1px solid var(--color-common-black);
				background: var(--color-common-black);
				color: var(--color-common-white);
			}
		}
	}
`;

export const TabWrap = styled.div<StyledProps>`
	display: flex;
	flex-direction: column;
	gap: 12px;
	
	${({$type}) => ($type === 'toggle' ? toggleStyles : boxStyles )}
	
`;