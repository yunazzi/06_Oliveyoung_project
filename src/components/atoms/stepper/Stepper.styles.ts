import styled from "styled-components";

export const Stepper = styled.div`
	display: flex;
	align-items: center;
	gap: 4px;
	
	height: 32px;
	width: 100px;
	border: 1px solid var(--color-gray-300);
	border-radius: 4px;
	background: var(--color-common-white);
	box-sizing: border-box;
	
	.num {
		min-width: 28px;
		display: inline-block;
		text-align: center;
	}
	
	button {
		margin: 4px;
	}
`;