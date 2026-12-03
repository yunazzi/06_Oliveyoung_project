import styled, {css} from "styled-components";

type StyledProps = {
	$type?: 'col' | 'row';
	$textAlign?: 'left' | 'center' | 'right';
	$paddingTop?: number;
}

export const Table = styled.table<StyledProps>`
	width: 100%;
	border-collapse: collapse;
	border-spacing: 0;
	table-layout: fixed;
	
	caption {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		border: 0;
	}
	
	${({$type, $textAlign, $paddingTop}) =>
		$type === 'col'		
		? css`
			/* thead가 있을 경우 */
			thead th {
				background: var(--color-gray-200);
				height: 56px;
				
				&:first-of-type {
					border-radius: 12px 0 0 0;
				}
				
				&:last-of-type {
					border-radius: 0 12px 0 0;
				}
			}
			tbody {
				th {
					border-bottom: 1px solid var(--color-gray-300);
				}
				
				tr {
					&:last-of-type {
						th, td {
							border: 0;
						}
					}
					
					th {
						font-size: var(--text-sub-title);
						line-height: var(--text-sub-title--line-height);
						letter-spacing: var(--text-sub-title--letter-spacing);
						font-weight: var(--font-weight-medium);
						color: var(--color-common-black);
					}
					
					td {
						text-align: center;
						height: 56px;
						border-bottom: 1px solid var(--color-gray-300);
						color: var(--color-gray-500);
					}
				}
				
			}
		` : css `
			/* thead가 없을 경우 */
			tbody {
				th, td {
					padding-top: ${$paddingTop}px;
				}
				th {
					text-align: left;
				}
				td {
					text-align: ${$textAlign};
				}
				
				tr:first-of-type {
					th, td {
						padding-top: 0;
					}
				}
			}
		`
	}
`;

export const Tr = styled.tr<{$paddingTop?: number}>`
    ${({$paddingTop}) => $paddingTop !== undefined && css`
        && > th, && > td {
            padding-top: ${$paddingTop}px;
        }
    `}
`;