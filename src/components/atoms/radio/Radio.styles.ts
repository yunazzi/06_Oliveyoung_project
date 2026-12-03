import styled from "styled-components";

export const Radio = styled.span`
	position: relative;
	display: inline-block;
	//font-size: 0;
	vertical-align: top;
	min-height: 22px;
	
	.ui-input {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		border: 0;
		
		&:checked {
			+ label {
				&::after {
					background: var(--color-common-black);
					width: 12px;
					height: 12px;
					left: 6px;
				}
			}
		}
		
		+ label {
			display: flex;
    		align-items: center;
			padding-left: 24px;
			min-height: 24px;
			
			position: relative;
			cursor: pointer;
			
			&::before {
				background: var(--color-common-white);
				border: 1px solid var(--color-gray-400);
				width: 18px;
				height: 18px;
				left: 3px;
			}
			
			&::before, &::after {
				border-radius: 24px;
				content: "";
				display: inline-block;
				position: absolute;
				top: 50%;
				
				transform: translateY(-50%);
				text-align: center;
				box-sizing: border-box;
			}
		}
	}
`;