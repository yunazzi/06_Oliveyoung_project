import styled from "styled-components";

export const Popup = styled.div`
	.sample-inner {
		padding: 30px;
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