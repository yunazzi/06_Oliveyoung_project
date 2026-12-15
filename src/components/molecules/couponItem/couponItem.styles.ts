import styled from "styled-components";

export const CouponList = styled.ul`
	display: flex;
	flex-direction: column;
	gap: 20px;
	margin-top: 12px;
	
	.coupon-item {
		position: relative;
		background: var(--color-common-white);
		border: 1px solid var(--color-gray-200);
		border-radius: 12px;
		padding: 16px;
		
		.click-area {
			position: absolute;
			inset: 0;
			z-index: 1;
			cursor: pointer;
		}
		
		&:has(input:checked) {
		   border-color: var(--color-common-black);
		}
		
		&.disabled {
			background: var(--color-gray-100);
			border: 1px solid var(--color-gray-200);
			color: var(--color-gray-500);
			
			.click-area {
				pointer-events: none
		   	}
			
			.title-wrap * {
				color: var(--color-gray-500);
			}
			
			.ui-chk {
				.ui-input + label::before {
					background: var(--color-gray-100);
				}
			}
		}
		
		.ui-chk {
			position: absolute;
		}
		
		.info-box {
			padding-left: 32px;
			
			.title-wrap {
				display: flex;
				align-items: flex-start;
				margin-bottom: 4px;
				
				.left-area {
					display: flex;
					align-items: center;
					gap: 8px;
				}
				.right-area {
					margin-left: auto;
				}
			}
			
			.date-wrap {
				display: flex;
				gap: 8px;
				margin-top: 12px;
				
				.period {
					display: flex;
					gap: 4px;
				}
			}
			
			.tag-wrap {
				position: absolute;
				bottom: 16px;
				right: 16px;
			}
		}
	}
`;