import styled from "styled-components";

export const pickupContWrap = styled.div`
	.green {
		color: var(--color-brand-green-600);
	}
`;

/* CASE1 : 픽업매장 설정 전 */
export const pickupBefore = styled.div`
	display: flex;
	flex-direction: column;
	gap: 16px;
	
	> div {
		display: flex;
		align-items: center;
		gap: 16px;
	}
	
	.left-area {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}
	
	.right-area {
		span {
			min-width: 71px;
			box-sizing: border-box;
		}
	}
`;

export const pickupStock = styled.div`
	.pickup-info-box {
        display: flex;
        flex-direction: column;
        gap: 8px;
        
        .store-info {
            display: flex;
            align-items: center;
            gap: 8px;
            
            .store-name {
                display: flex;
                align-items: center;
                gap: 4px;
            }
            
            .right-area {
                margin-left: auto;
            }
        }
        
        .stock-info {
            display: flex;
            gap: 2px;
        }
        
        .address-info {
            display: flex;
            flex-direction: column;
            gap: 4px;
        }
    }
`;