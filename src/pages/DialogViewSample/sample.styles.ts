import styled from "styled-components";

export const Popup = styled.div`
	.sample-inner {
		display: flex;
		flex-direction: column;
		gap: 20px;
		padding: 30px;
	}
	
	.delivery-method-change-list {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
`;

export const OptionChangePopup = styled.div`
	.box-wrap {
		display: flex;
		
		.prod-price {
			display: flex;
			align-items: center;
			gap: 4px;
			margin-left: auto;
			
			.price-group {
				&.origin {
					color: inherit;
				}
				color: var(--color-brand-coral-600);
			}
		}
	}
`;

export const DeliveryChangePopup = styled.div`
	.delivery-prod-list {
		display: flex;
		flex-direction: column;
		gap: 12px;
		overflow-y: auto;
		
		.delivery-prod-item {
			display: flex;
			gap: 12px;
			align-items: center;
		}
	}
	
	.delivery-method-change-list {
		margin-top: 20px;
	}
`;

export const MyCouponPopup = styled.div`
	
`;