import styled, {css} from "styled-components";

type StyledProps = {
	$type?: 'dash' | 'dot';
	$color?: string;
};

export const TextList = styled.ul<StyledProps>`
	position: relative;
	display: block;
	word-break: keep-all;
	word-wrap: break-word;
	
	.info-text-item {
		~.info-text-item {
			margin-top: 2px;
		}
	}
	
	${({$type}) =>
		$type === 'dash' ? 
		css `
			margin-top: 0;
			
			.dash-text {
				padding-left: 8px;
				
				&::before {
					display: block;
					position: absolute;
					left: 0;
					content: "-";
					top: 0;
				}
			}
		`
	: 
		css `
			.dot-text {
				position: relative;
				padding-left: 16px;
				
				&::before {
					display: block;
					position: absolute;
					left: 6px;
					top: 50%;
					transform: translateY(-50%);
					content: "";
					width: 2px;
					height: 2px;
					border-radius: 50%;
					background-color: currentColor;
				}
			}
		`
	}
`;