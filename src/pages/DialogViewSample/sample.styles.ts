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

export const MyCouponPopup = styled.div``;

export const PickupServicePopup = styled.div`
	.service-step-info {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 8px 12px;
		position: relative;
	}
	.step-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 8px;
		
		.step {
			position: absolute;
		}
		
		.icon-box {
			position: relative;
			width: 64px;
			height: 64px;
			border-radius: 32px;
			background: var(--color-gray-100);
			
			span {
				width: 28px;
				height: 28px;
				position: absolute;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);
			}
		}
		.info-box {
			display: flex;
			gap: 4px;
		}
	}
`;

export const DeliveryInfoPopup = styled.div`
	display: flex;
	flex-direction: column;
	gap: 16px;
	
	.box-area {
		border: 1px solid var(--color-gray-200);
		border-radius: 12px;
		
		.box-item {
			display: flex;
			padding: 14px 16px;
			.left-area {
				width: 112px;
			}
			
			~ .box-item {
				border-top: 1px solid var(--color-gray-200);
			}
		}
	}
`;

export const TodayDeliveryPopup = styled.div`
	display: flex;
	flex-direction: column;
	gap: 16px;
	
	.title-wrap {
		display: flex;
		gap: 12px;
		align-items: center;
	}
	
	.box-area {
		border: 1px solid var(--color-gray-200);
		border-radius: 12px;
		
		.box-item {
			display: flex;
			padding: 14px 16px;
			.left-area {
				width: 112px;
			}
			
			~ .box-item {
				border-top: 1px solid var(--color-gray-200);
			}
		}
	}
`;