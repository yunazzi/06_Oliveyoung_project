import styled from "styled-components";

export const FoldingBox = styled.div`
	.fold-list {
		.fold-item {
			.fold-header {
				position: relative;
                display: flex;
                justify-content: space-between;
                align-items: center;
                min-height: 32px;
				
				.btn-fold { // 폴딩누르면 전체 닫히는 방법 시도하기
					position: absolute;
					inset: 0;
                    
                    .icon-fold {
                        position: absolute;
                        top: 0;
                        right: 0;
                        display: block;
                        margin: 4px;
                    }
				}

                .fold-title:has(input) {
                    position: relative;
                    z-index: 2;
                }
			}
			.fold-content { /* 수정필요 */
                &:has(.prod-item) {
                    border-top: 1px solid var(--color-gray-300);
                    padding-top: 12px;
                    margin-top: 8px;
                }
                
                &:has(.exp-prod-wrap) {
                    padding-top: 16px;
                }
			}
		}
	}
`;