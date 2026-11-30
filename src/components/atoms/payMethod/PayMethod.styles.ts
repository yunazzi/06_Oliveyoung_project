import styled from "styled-components";

export const PayMethod = styled.div`
	
`;

export const PayMethodList = styled.ul`
	display: grid;
	gap: 18px 16px;
	grid-template-columns: repeat(4, 140px);
	
	.payment-method-item {
		width: 140px;
		
		.btn-payment-method {
			min-width: 140px;
		}
	}
`;

export const PayMethodCont = styled.div`
	.payment-benefit-item {
		~.payment-benefit-item {
			margin-top: 6px;
		}
		
		.dese-title {
			margin-bottom: 2px;
		}
	}
`;