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
		
		.ui-chk {
			position: absolute;
			//inset: 0;
			//background: var(--color-brand-coral-600);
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
		}
	}
`;